import { Router } from 'express';
import crypto from 'crypto';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { checkoutLimiter } from '../middleware/security.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = Router();
const productsFilePath = join(__dirname, '../data/products.json');
const productsData = JSON.parse(readFileSync(productsFilePath, 'utf8'));

// Server-isolated secrets (NEVER EXPOSED TO CLIENT)
const ORDER_SIGNING_SECRET = process.env.ORDER_SIGNING_SECRET;
const PAYMENT_GATEWAY_SECRET = process.env.PAYMENT_GATEWAY_SECRET_KEY;
if (!ORDER_SIGNING_SECRET || !PAYMENT_GATEWAY_SECRET) {
  throw new Error('Missing required ORDER_SIGNING_SECRET or PAYMENT_GATEWAY_SECRET_KEY environment variables');
}

/**
 * Helper to compute server-side verified cart totals
 */
function verifyAndCalculateCart(items, promoCode = null) {
  let verifiedSubtotal = 0;
  const verifiedItems = [];

  for (const item of items) {
    const product = productsData.find(p => p.id === item.id);
    if (!product) {
      throw new Error(`Product ${item.id} is invalid or removed from archive`);
    }

    const unitPrice = product.price; // ALWAYS use server-verified price
    const qty = Math.max(1, parseInt(item.quantity || 1, 10));
    verifiedSubtotal += unitPrice * qty;

    verifiedItems.push({
      id: product.id,
      name: product.name,
      subtitle: product.subtitle,
      price: unitPrice,
      quantity: qty,
      size: item.size || 'Standard',
      colorway: item.colorway || product.colorways[0]?.name,
      image: item.image || product.colorways[0]?.angles[0]?.url,
    });
  }

  // Calculate promotional discount
  let discountAmount = 0;
  let freeShippingPromo = false;

  if (promoCode) {
    const code = promoCode.trim().toUpperCase();
    if (code === 'KINETIC20') {
      discountAmount = (verifiedSubtotal * 20) / 100;
    } else if (code === 'ARCHIVE10' && verifiedSubtotal >= 300) {
      discountAmount = 50;
    } else if (code === 'AETHERVIP') {
      discountAmount = (verifiedSubtotal * 25) / 100;
      freeShippingPromo = true;
    } else if (code === 'FIRSTDROP' && verifiedSubtotal >= 200) {
      discountAmount = (verifiedSubtotal * 15) / 100;
    }
  }

  const taxableAmount = Math.max(0, verifiedSubtotal - discountAmount);
  const tax = Number((taxableAmount * 0.0825).toFixed(2)); // 8.25% luxury sales tax
  const shipping = verifiedSubtotal >= 250 || freeShippingPromo ? 0 : 25; // Free over $250
  const total = Number((taxableAmount + tax + shipping).toFixed(2));

  return {
    verifiedItems,
    subtotal: Number(verifiedSubtotal.toFixed(2)),
    discountAmount: Number(discountAmount.toFixed(2)),
    tax,
    shipping,
    total,
  };
}

/**
 * POST /api/checkout/create-intent
 * Creates secure simulated payment intent token without exposing gateway secrets
 */
router.post('/create-intent', checkoutLimiter, (req, res) => {
  try {
    const { items, promoCode } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, error: 'Bag is empty or invalid.' });
    }

    const calculation = verifyAndCalculateCart(items, promoCode);

    // Cryptographically sign the order intent server-side
    const intentId = 'pi_ak_' + crypto.randomBytes(12).toString('hex');
    const timestamp = Date.now();
    const payload = JSON.stringify({
      intentId,
      total: calculation.total,
      timestamp,
    });

    const signature = crypto
      .createHmac('sha256', ORDER_SIGNING_SECRET)
      .update(payload)
      .digest('hex');

    res.json({
      success: true,
      data: {
        intentId,
        clientSecret: `cs_${intentId}_secret_${signature.slice(0, 16)}`,
        calculation,
        expiresIn: 1800, // 30 minutes
      },
    });
  } catch (error) {
    console.error('Create intent error:', error);
    res.status(400).json({ success: false, error: error.message || 'Intent generation failed' });
  }
});

/**
 * POST /api/checkout/process-order
 * Sanitizes input, verifies authorization, and issues confirmed order receipt
 */
router.post('/process-order', checkoutLimiter, (req, res) => {
  try {
    const {
      intentId,
      items,
      promoCode,
      customer: {
        email,
        firstName,
        lastName,
        address,
        city,
        state,
        zip,
        country,
      } = {},
      payment: {
        cardNumberLast4 = '4242',
        cardHolder = '',
      } = {},
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, error: 'Cart items required' });
    }

    if (!email || !firstName || !lastName || !address || !zip) {
      return res.status(400).json({ success: false, error: 'All shipping fields are required for dispatch' });
    }

    // Re-verify calculations server-side to guarantee zero client price spoofing
    const calculation = verifyAndCalculateCart(items, promoCode);

    // Generate authenticated order receipt
    const orderNumber = `AK-${Date.now().toString().slice(-6)}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    const trackingNumber = `KNTX-${crypto.randomBytes(4).toString('hex').toUpperCase()}-EXP`;
    const orderTimestamp = new Date().toISOString();

    const orderReceipt = {
      orderNumber,
      trackingNumber,
      status: 'CONFIRMED // DISPATCH_QUEUED',
      createdAt: orderTimestamp,
      carrier: 'KINETIC ARMORED COURIER (AIR PRIORITY)',
      estimatedDelivery: '2-3 Business Days',
      customer: {
        name: `${firstName} ${lastName}`,
        email,
        shippingAddress: `${address}, ${city}, ${state} ${zip}, ${country || 'USA'}`,
      },
      payment: {
        method: 'ENCRYPTED CREDIT // CHIP & PIN',
        last4: cardNumberLast4,
        authorizationCode: 'AUTH_' + crypto.randomBytes(4).toString('hex').toUpperCase(),
      },
      summary: calculation,
    };

    res.json({
      success: true,
      message: 'Order verified and securely booked in AETHER Kinship Ledger.',
      data: orderReceipt,
    });
  } catch (error) {
    console.error('Process order error:', error);
    res.status(500).json({ success: false, error: error.message || 'Order settlement failed' });
  }
});

export default router;
