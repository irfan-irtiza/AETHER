import { Router } from 'express';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = Router();
const productsFilePath = join(__dirname, '../data/products.json');
const productsData = JSON.parse(readFileSync(productsFilePath, 'utf8'));

/**
 * GET /api/products
 * Faceted filtering & sorting
 */
router.get('/', (req, res) => {
  try {
    const { category, minPrice, maxPrice, size, inStock, q, sort, featured } = req.query;

    let results = [...productsData];

    // Filter by category
    if (category && category !== 'all') {
      results = results.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    // Filter by price range
    if (minPrice) {
      results = results.filter(p => p.price >= Number(minPrice));
    }
    if (maxPrice) {
      results = results.filter(p => p.price <= Number(maxPrice));
    }

    // Filter by size
    if (size && size !== 'all') {
      results = results.filter(p => p.sizes && p.sizes.includes(size));
    }

    // Filter by inStock
    if (inStock === 'true') {
      results = results.filter(p => p.inStock === true);
    }

    // Filter by featured
    if (featured === 'true') {
      results = results.filter(p => p.isFeatured === true);
    }

    // Search query across name, subtitle, description, specs
    if (q) {
      const query = q.toLowerCase().trim();
      results = results.filter(p => {
        return (
          p.name.toLowerCase().includes(query) ||
          p.subtitle.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          (p.specs && p.specs.some(s => s.toLowerCase().includes(query)))
        );
      });
    }

    // Sorting
    if (sort === 'price-asc') {
      results.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      results.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      results.sort((a, b) => b.rating - a.rating);
    } else {
      // Default: featured first, then id
      results.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    res.json({
      success: true,
      count: results.length,
      data: results,
      categories: ['all', 'sneakers', 'outerwear', 'bottoms', 'accessories'],
      allSizes: ['US 7', 'US 7.5', 'US 8', 'US 8.5', 'US 9', 'US 9.5', 'US 10', 'US 10.5', 'US 11', 'US 11.5', 'US 12', 'US 12.5', 'S', 'M', 'L', 'XL', 'ONE SIZE'],
      priceRange: { min: 140, max: 890 }
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});

/**
 * GET /api/products/search/suggest
 * Predictive instant search bar suggestions
 */
router.get('/search/suggest', (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 1) {
      return res.json({ suggestions: [], products: [] });
    }

    const query = q.toLowerCase().trim();
    const matchedProducts = productsData
      .filter(p => p.name.toLowerCase().includes(query) || p.subtitle.toLowerCase().includes(query) || p.category.toLowerCase().includes(query))
      .slice(0, 5)
      .map(p => ({
        id: p.id,
        name: p.name,
        subtitle: p.subtitle,
        category: p.category,
        price: p.price,
        image: p.colorways[0]?.angles[0]?.url,
        badge: p.badge
      }));

    const tags = ['Titanium', 'Vibram Outsole', '3L Membrane', 'Modular Sling', 'Triple Obsidian', 'Carbon Flight Plate']
      .filter(t => t.toLowerCase().includes(query))
      .slice(0, 3);

    res.json({
      success: true,
      suggestions: tags,
      products: matchedProducts
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to generate suggestions' });
  }
});

/**
 * GET /api/products/:id
 */
router.get('/:id', (req, res) => {
  try {
    const product = productsData.find(p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found in archive' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});

export default router;
