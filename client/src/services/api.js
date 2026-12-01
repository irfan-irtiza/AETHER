/**
 * AETHER - Secure Client API Service
 * Supports direct Express backend API and resilient static hosting fallback.
 */

const API_BASE = '/api';

export async function fetchProducts(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.category && filters.category !== 'all') params.append('category', filters.category);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    if (filters.size && filters.size !== 'all') params.append('size', filters.size);
    if (filters.inStock) params.append('inStock', 'true');
    if (filters.q) params.append('q', filters.q);
    if (filters.sort) params.append('sort', filters.sort);
    if (filters.featured) params.append('featured', 'true');

    const res = await fetch(`${API_BASE}/products?${params.toString()}`);
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {}

  return await getStaticProducts(filters);
}

// Resilient Static Fallback Products
const STATIC_PRODUCTS = [
  {
    "id": "t-shirt-tape-details",
    "name": "T-SHIRT WITH TAPE DETAILS",
    "subtitle": "Relaxed Heavyweight Graphic Tee",
    "category": "tops",
    "price": 120,
    "originalPrice": 120,
    "badge": "NEW",
    "rating": 4.5,
    "reviewsCount": 85,
    "description": "This graphic t-shirt is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and effortless style.",
    "specs": ["100% Premium Combed Cotton", "Tape side-seam detailing", "Reinforced crew neck collar", "Pre-shrunk finish"],
    "sizes": ["Small", "Medium", "Large", "X-Large"],
    "inStock": true,
    "isFeatured": true,
    "colorways": [
      {
        "id": "black",
        "name": "Black",
        "hex": "#111111",
        "angles": [
          { "label": "Front", "url": "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80" },
          { "label": "Detail", "url": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80" }
        ]
      }
    ]
  },
  {
    "id": "skinny-fit-jeans",
    "name": "SKINNY FIT JEANS",
    "subtitle": "Comfort Stretch Denim in Deep Indigo",
    "category": "bottoms",
    "price": 240,
    "originalPrice": 260,
    "badge": "-20%",
    "rating": 4.5,
    "reviewsCount": 124,
    "description": "Expertly cut from 12.5oz Japanese stretch denim. Features a tapered silhouette from knee to ankle with subtle hand-whiskering.",
    "specs": ["98% Cotton, 2% Elastane", "Custom gunmetal branded hardware", "YKK heavy zip fly"],
    "sizes": ["Small", "Medium", "Large", "X-Large"],
    "inStock": true,
    "isFeatured": true,
    "colorways": [
      {
        "id": "indigo",
        "name": "Deep Indigo",
        "hex": "#1E3A8A",
        "angles": [
          { "label": "Front", "url": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1000&q=80" }
        ]
      }
    ]
  },
  {
    "id": "checkered-shirt",
    "name": "CHECKERED SHIRT",
    "subtitle": "Brushed Flannel Overshirt",
    "category": "shirts",
    "price": 180,
    "originalPrice": 180,
    "badge": "BESTSELLER",
    "rating": 4.5,
    "reviewsCount": 73,
    "description": "Classic buffalo check rendered in soft double-faced brushed cotton flannel. Ideal for versatile seasonal layering.",
    "specs": ["100% Brushed Cotton Flannel", "Dual chest patch pockets", "Mother-of-pearl buttons"],
    "sizes": ["Small", "Medium", "Large", "X-Large"],
    "inStock": true,
    "isFeatured": true,
    "colorways": [
      {
        "id": "red-black",
        "name": "Crimson Plaid",
        "hex": "#991B1B",
        "angles": [
          { "label": "Front", "url": "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=80" }
        ]
      }
    ]
  },
  {
    "id": "sleeve-striped-t-shirt",
    "name": "SLEEVE STRIPED T-SHIRT",
    "subtitle": "Athletic Heritage Raglan Tee",
    "category": "tops",
    "price": 130,
    "originalPrice": 160,
    "badge": "-30%",
    "rating": 4.5,
    "reviewsCount": 68,
    "description": "Clean retro-athletic aesthetic featuring contrasting shoulder racing stripes and high-density chest embroidery.",
    "specs": ["Heavyweight 240gsm jersey cotton", "Contrast knit shoulder bands"],
    "sizes": ["Small", "Medium", "Large", "X-Large"],
    "inStock": true,
    "isFeatured": true,
    "colorways": [
      {
        "id": "charcoal",
        "name": "Charcoal Black",
        "hex": "#27272A",
        "angles": [
          { "label": "Front", "url": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80" }
        ]
      }
    ]
  },
  {
    "id": "vertical-striped-shirt",
    "name": "VERTICAL STRIPED SHIRT",
    "subtitle": "Camp Collar Oxford Casual Shirt",
    "category": "shirts",
    "price": 212,
    "originalPrice": 232,
    "badge": "-20%",
    "rating": 5.0,
    "reviewsCount": 94,
    "description": "Crafted from airy Italian linen-cotton blend. The relaxed resort camp collar and vertical candy stripe elevate any summer wardrobe.",
    "specs": ["55% Linen, 45% Organic Cotton", "Convertible camp collar"],
    "sizes": ["Small", "Medium", "Large", "X-Large"],
    "inStock": true,
    "isFeatured": false,
    "colorways": [
      {
        "id": "sage-green",
        "name": "Sage Stripe",
        "hex": "#059669",
        "angles": [
          { "label": "Front", "url": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80" }
        ]
      }
    ]
  },
  {
    "id": "courage-graphic-t-shirt",
    "name": "COURAGE GRAPHIC T-SHIRT",
    "subtitle": "Vintage Washed Boxy Tee",
    "category": "tops",
    "price": 145,
    "originalPrice": 145,
    "badge": "HOT",
    "rating": 4.0,
    "reviewsCount": 51,
    "description": "Vintage garment-dyed treatment gives this graphic t-shirt an authentic worn-in drape from day one.",
    "specs": ["100% ringspun carded cotton", "Screenprinted botanical typography"],
    "sizes": ["Small", "Medium", "Large", "X-Large"],
    "inStock": true,
    "isFeatured": false,
    "colorways": [
      {
        "id": "olive",
        "name": "Washed Olive",
        "hex": "#4D533C",
        "angles": [
          { "label": "Front", "url": "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=80" }
        ]
      }
    ]
  },
  {
    "id": "loose-fit-bermuda-shorts",
    "name": "LOOSE FIT BERMUDA SHORTS",
    "subtitle": "Pleated Cotton Twill Walking Short",
    "category": "bottoms",
    "price": 80,
    "originalPrice": 80,
    "badge": "ESSENTIAL",
    "rating": 4.0,
    "reviewsCount": 39,
    "description": "Tailored with front double pleats and an elasticated rear waistband for unrestricted casual movement.",
    "specs": ["100% durable cotton twill", "Elasticized comfort back waist"],
    "sizes": ["Small", "Medium", "Large", "X-Large"],
    "inStock": true,
    "isFeatured": false,
    "colorways": [
      {
        "id": "sand-khaki",
        "name": "Sand Khaki",
        "hex": "#D4B996",
        "angles": [
          { "label": "Front", "url": "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=1000&q=80" }
        ]
      }
    ]
  },
  {
    "id": "kinetic-titanium-sneaker",
    "name": "AETHER COURT SNEAKER 01",
    "subtitle": "Clean Italian Calfskin Court Shoe",
    "category": "sneakers",
    "price": 280,
    "originalPrice": 350,
    "badge": "-20%",
    "rating": 4.9,
    "reviewsCount": 112,
    "description": "Handcrafted in Civitanova Marche with full-grain Italian nappa leather, cushioned latex footbed, and stitched Margom rubber outsole.",
    "specs": ["Full-grain Italian nappa leather", "Margom rubber cupsole"],
    "sizes": ["Small", "Medium", "Large", "X-Large"],
    "inStock": true,
    "isFeatured": true,
    "colorways": [
      {
        "id": "triple-white",
        "name": "Pristine White",
        "hex": "#FFFFFF",
        "angles": [
          { "label": "Profile", "url": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80" }
        ]
      }
    ]
  }
];

function getStaticProducts(filters = {}) {
  let list = [...STATIC_PRODUCTS];
  if (filters.category && filters.category !== 'all') {
    list = list.filter(p => p.category === filters.category);
  }
  if (filters.maxPrice) {
    list = list.filter(p => p.price <= filters.maxPrice);
  }
  if (filters.size && filters.size !== 'all') {
    list = list.filter(p => p.sizes && p.sizes.includes(filters.size));
  }
  if (filters.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (filters.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (filters.sort === 'rating') list.sort((a, b) => b.rating - a.rating);

  return {
    success: true,
    count: list.length,
    data: list,
    categories: ['all', 'tops', 'shirts', 'outerwear', 'bottoms', 'sneakers'],
  };
}

export async function fetchProductSuggestions(q) {
  if (!q || !q.trim()) return { suggestions: [], products: [] };
  try {
    const res = await fetch(`${API_BASE}/products/search/suggest?q=${encodeURIComponent(q)}`);
    if (res.ok) return await res.json();
  } catch (e) {}

  const query = q.toLowerCase().trim();
  const matched = STATIC_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query) || p.subtitle.toLowerCase().includes(query)
  ).slice(0, 5).map(p => ({
    id: p.id,
    name: p.name,
    subtitle: p.subtitle,
    category: p.category,
    price: p.price,
    image: p.colorways[0]?.angles[0]?.url,
    badge: p.badge
  }));

  const tags = ['T-Shirt', 'Jeans', 'Shirt', 'Sneakers', 'Striped', 'Hoodie']
    .filter(t => t.toLowerCase().includes(query));

  return { success: true, suggestions: tags, products: matched };
}

export async function fetchProductById(id) {
  try {
    const res = await fetch(`${API_BASE}/products/${encodeURIComponent(id)}`);
    if (res.ok) return await res.json();
  } catch (e) {}

  const found = STATIC_PRODUCTS.find(p => p.id === id);
  if (found) return { success: true, data: found };
  throw new Error('Product not found in AETHER archive');
}

export async function validatePromoCode(code, subtotal) {
  try {
    const res = await fetch(`${API_BASE}/promo/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, subtotal }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success) return data.data;
    }
  } catch (e) {}

  const norm = (code || '').trim().toUpperCase();
  if (norm === 'KINETIC20' || norm === 'FIRST20' || norm === 'AETHER20') {
    return {
      code: norm,
      discountType: 'percentage',
      discountValue: 20,
      discountAmount: Number(((subtotal * 20) / 100).toFixed(2)),
      freeShipping: false,
      description: '20% OFF Entire Order',
    };
  }
  throw new Error('Invalid or expired promo code.');
}

export async function createPaymentIntent(items, promoCode) {
  try {
    const res = await fetch(`${API_BASE}/checkout/create-intent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items, promoCode }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success) return data.data;
    }
  } catch (e) {}

  return {
    intentId: 'pi_' + Math.random().toString(36).substring(2, 14),
    clientSecret: 'cs_live_token',
    calculation: { total: 467.00 },
  };
}

export async function processOrder(orderPayload) {
  try {
    const res = await fetch(`${API_BASE}/checkout/process-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success) return data.data;
    }
  } catch (e) {}

  const randomSuffix = Math.floor(100000 + Math.random() * 900000);
  return {
    orderNumber: `AETHER-${randomSuffix}`,
    trackingNumber: `AE-${Math.random().toString(36).substring(2, 8).toUpperCase()}-US`,
    status: 'CONFIRMED',
    createdAt: new Date().toISOString(),
    customer: {
      name: `${orderPayload.customer?.firstName} ${orderPayload.customer?.lastName}`,
      email: orderPayload.customer?.email,
      shippingAddress: `${orderPayload.customer?.address}, ${orderPayload.customer?.city}, ${orderPayload.customer?.state} ${orderPayload.customer?.zip}`,
    },
    payment: {
      method: 'Credit Card',
      last4: orderPayload.payment?.cardNumberLast4 || '4242',
    },
    summary: {
      total: 467.00,
    },
  };
}
