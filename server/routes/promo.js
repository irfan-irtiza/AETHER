import { Router } from 'express';

const router = Router();

const PROMO_CODES = {
  KINETIC20: {
    code: 'KINETIC20',
    type: 'percentage',
    value: 20,
    minSubtotal: 0,
    description: '20% OFF Entire Kinetic Order',
  },
  ARCHIVE10: {
    code: 'ARCHIVE10',
    type: 'fixed',
    value: 50,
    minSubtotal: 300,
    description: '$50 OFF Orders Over $300',
  },
  AETHERVIP: {
    code: 'AETHERVIP',
    type: 'percentage',
    value: 25,
    minSubtotal: 0,
    freeShipping: true,
    description: '25% OFF + Complimentary Global Priority Courier',
  },
  FIRSTDROP: {
    code: 'FIRSTDROP',
    type: 'percentage',
    value: 15,
    minSubtotal: 200,
    description: '15% OFF Debut Release for Orders $200+',
  },
};

/**
 * POST /api/promo/validate
 */
router.post('/validate', (req, res) => {
  try {
    const { code, subtotal = 0 } = req.body;
    if (!code || typeof code !== 'string') {
      return res.status(400).json({ success: false, error: 'Promo code is required' });
    }

    const normalizedCode = code.trim().toUpperCase();
    const promo = PROMO_CODES[normalizedCode];

    if (!promo) {
      return res.status(404).json({
        success: false,
        error: 'Invalid or expired promotional code.',
      });
    }

    const currentSubtotal = Number(subtotal);

    if (promo.minSubtotal && currentSubtotal < promo.minSubtotal) {
      return res.status(400).json({
        success: false,
        error: `Code requires a minimum subtotal of $${promo.minSubtotal}. Add $${(promo.minSubtotal - currentSubtotal).toFixed(2)} to qualify.`,
      });
    }

    let discountAmount = 0;
    if (promo.type === 'percentage') {
      discountAmount = (currentSubtotal * promo.value) / 100;
    } else if (promo.type === 'fixed') {
      discountAmount = Math.min(promo.value, currentSubtotal);
    }

    res.json({
      success: true,
      data: {
        code: promo.code,
        discountType: promo.type,
        discountValue: promo.value,
        discountAmount: Number(discountAmount.toFixed(2)),
        freeShipping: Boolean(promo.freeShipping),
        description: promo.description,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to validate promo code' });
  }
});

export default router;
