/**
 * Input sanitization middleware for search, promo, and checkout data
 */
export function sanitizeString(val) {
  if (typeof val !== 'string') return val;
  return val
    .replace(/[<>]/g, '') // Strip basic HTML tags
    .replace(/javascript:/gi, '') // Strip JS protocol attempts
    .replace(/on\w+=/gi, '') // Strip inline event handlers
    .trim();
}

export function sanitizeObject(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) {
    return obj.map(sanitizeObject);
  }
  const clean = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      clean[key] = sanitizeString(value);
    } else if (typeof value === 'object' && value !== null) {
      clean[key] = sanitizeObject(value);
    } else {
      clean[key] = value;
    }
  }
  return clean;
}

export function sanitizeMiddleware(req, res, next) {
  if (req.body) {
    req.body = sanitizeObject(req.body);
  }
  if (req.query) {
    req.query = sanitizeObject(req.query);
  }
  if (req.params) {
    req.params = sanitizeObject(req.params);
  }
  next();
}
