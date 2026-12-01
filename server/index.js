import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';
import { helmetMiddleware, apiLimiter, corsOptions } from './middleware/security.js';
import { sanitizeMiddleware } from './middleware/sanitize.js';
import productsRoutes from './routes/products.js';
import promoRoutes from './routes/promo.js';
import checkoutRoutes from './routes/checkout.js';

// Load server-isolated environment secrets
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Web Hardening: Explicitly intercept and block any attempt to probe .env files or root secrets
app.use((req, res, next) => {
  const normalizedPath = req.path.toLowerCase();
  if (
    normalizedPath.includes('.env') ||
    normalizedPath.includes('.git') ||
    normalizedPath.includes('package.json') ||
    normalizedPath.includes('node_modules')
  ) {
    console.warn(`[SECURITY ALERT] Unauthorized access attempt blocked from IP ${req.ip} for path: ${req.path}`);
    return res.status(404).send('Not Found');
  }
  next();
});

// Hardened HTTP security headers (CSP, HSTS, X-Frame-Options, X-Content-Type)
app.use(helmetMiddleware);

// CORS
app.use(cors(corsOptions));

// Body parsing with size limitations to prevent memory exhaustion attacks
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

// Input sanitization middleware
app.use(sanitizeMiddleware);

// Global API rate limiting
app.use('/api', apiLimiter);

// Mount API routes
app.use('/api/products', productsRoutes);
app.use('/api/promo', promoRoutes);
app.use('/api/checkout', checkoutRoutes);

// Health & Security Status Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    service: 'AETHER // KINETIC API Core',
    security: {
      headersHardened: true,
      rateLimiterActive: true,
      secretsIsolated: Boolean(process.env.PAYMENT_GATEWAY_SECRET_KEY && process.env.ORDER_SIGNING_SECRET),
      envExposedToClient: false,
    },
    timestamp: new Date().toISOString(),
  });
});

// Serve frontend in production
const clientDistPath = join(__dirname, '../client/dist');
app.use(express.static(clientDistPath));

// Fallback to client SPA for non-API routes
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  res.sendFile(join(clientDistPath, 'index.html'), (err) => {
    if (err) {
      // In dev mode when client/dist isn't built yet, respond informatively
      res.status(200).send(`
        <!DOCTYPE html>
        <html>
          <head><title>AETHER // KINETIC API</title></head>
          <body style="background:#0A0A0C; color:#F5F5F7; font-family:sans-serif; padding:40px; text-align:center;">
            <h1 style="letter-spacing:4px;">AETHER // KINETIC</h1>
            <p style="color:#8E8E93;">Backend API Server is active on port ${PORT}. Client Vite dev server is on port 5173.</p>
          </body>
        </html>
      `);
    }
  });
});

app.listen(PORT, () => {
  console.log(`[AETHER // KINETIC] Hardened Server listening on http://localhost:${PORT}`);
  console.log(`[SECURITY] Private secrets loaded into memory. .env shielded from client.`);
});
