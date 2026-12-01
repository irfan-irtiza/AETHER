import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/layout/Navbar';
import EditorialHero from './components/home/EditorialHero';
import CatalogTopBar from './components/catalog/CatalogTopBar';
import FacetedFilter from './components/catalog/FacetedFilter';
import ProductGrid from './components/catalog/ProductGrid';
import Footer from './components/layout/Footer';
import ProductDetailModal from './components/product/ProductDetailModal';
import DrawerCart from './components/cart/DrawerCart';
import WishlistModal from './components/cart/WishlistModal';
import CheckoutModal from './components/checkout/CheckoutModal';
import { useCart } from './context/CartContext';
import { fetchProducts, fetchProductById } from './services/api';

export default function App() {
  const { notification } = useCart();

  // Navigation tab: 'home' | 'products' | 'new'
  const [activeTab, setActiveTab] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('tab') || 'products';
    } catch {
      return 'products';
    }
  });

  // Products & Filter state
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('category') || 'all';
    } catch {
      return 'all';
    }
  });
  const [selectedSize, setSelectedSize] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [maxPrice, setMaxPrice] = useState(890);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeQuickTag, setActiveQuickTag] = useState('ALL');
  const [isLoading, setIsLoading] = useState(true);

  // Wishlist state
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('aether_wishlist');
      return saved ? JSON.parse(saved) : ['t-shirt-tape-details'];
    } catch {
      return ['t-shirt-tape-details'];
    }
  });
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Modals & Direct URL Product Linking
  const [selectedProductId, setSelectedProductId] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('product') || null;
    } catch {
      return null;
    }
  });
  const [activeModalProduct, setActiveModalProduct] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Handle browser Back / Forward popstate
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const prod = params.get('product');
      const tab = params.get('tab');
      const cat = params.get('category');
      setSelectedProductId(prod || null);
      if (tab) setActiveTab(tab);
      if (cat) setSelectedCategory(cat);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update URL and Document Title when product is inspected
  useEffect(() => {
    const url = new URL(window.location.href);
    if (selectedProductId) {
      url.searchParams.set('product', selectedProductId);
      window.history.replaceState({}, '', url.toString());
      if (activeModalProduct) {
        document.title = `${activeModalProduct.name} — AETHER`;
      }
    } else {
      url.searchParams.delete('product');
      window.history.replaceState({}, '', url.toString());
      document.title = 'AETHER | Contemporary Editorial Apparel';
    }
  }, [selectedProductId, activeModalProduct]);

  // Sync wishlist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('aether_wishlist', JSON.stringify(wishlist));
    } catch (e) {}
  }, [wishlist]);

  const toggleWishlist = (id) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Load products
  const loadProducts = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fetchProducts({
        category: selectedCategory,
        size: selectedSize,
        maxPrice,
        inStock: inStockOnly,
        q: searchQuery,
      });
      setProducts(data.data || []);
    } catch (err) {
      console.error('Failed to load products:', err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedCategory, selectedSize, maxPrice, inStockOnly, searchQuery]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Load PDP modal product
  useEffect(() => {
    if (!selectedProductId) {
      setActiveModalProduct(null);
      return;
    }
    const found = products.find((p) => p.id === selectedProductId);
    if (found) {
      setActiveModalProduct(found);
    } else {
      fetchProductById(selectedProductId)
        .then((res) => setActiveModalProduct(res.data))
        .catch((err) => console.error(err));
    }
  }, [selectedProductId, products]);

  const handleSelectQuickTag = (tagLabel, tagCat) => {
    setActiveQuickTag(tagLabel);
    setSelectedCategory(tagCat);
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col justify-between font-body antialiased selection:bg-black selection:text-white">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-16 right-6 z-50 animate-slideLeft">
          <div className="bg-black text-white px-4 py-2.5 rounded-full text-xs font-medium shadow-xl flex items-center gap-2">
            <span>{notification.message}</span>
          </div>
        </div>
      )}

      <div>
        {/* Navbar Matching Reference Header */}
        <Navbar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          wishlistCount={wishlist.length}
        />

        {/* Hero Section (Visible when tab is 'home') */}
        {activeTab === 'home' && (
          <EditorialHero
            onGoToShop={() => setActiveTab('products')}
            onSearch={(query) => {
              setSearchQuery(query);
              setActiveTab('products');
            }}
          />
        )}

        {/* Main Product Catalog Section (Visible in 'products' and 'new') */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          
          {/* Top Bar with Breadcrumb, Title & Quick Category Tags */}
          <CatalogTopBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            activeQuickTag={activeQuickTag}
            onSelectQuickTag={handleSelectQuickTag}
            productCount={products.length}
          />

          {/* 2-Column Layout matching Slide 1 of reference image */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
            
            {/* Left Sidebar: Filters */}
            <FacetedFilter
              selectedSize={selectedSize}
              onSelectSize={setSelectedSize}
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                setActiveQuickTag(cat.toUpperCase());
              }}
              inStockOnly={inStockOnly}
              onToggleInStock={setInStockOnly}
              maxPrice={maxPrice}
              onPriceChange={setMaxPrice}
              selectedColor={selectedColor}
              onSelectColor={setSelectedColor}
            />

            {/* Right: 3-Column Product Grid */}
            <div className="flex-1 w-full">
              <ProductGrid
                products={products}
                isLoading={isLoading}
                onSelectProduct={(id) => setSelectedProductId(id)}
                wishlist={wishlist}
                onToggleWishlist={toggleWishlist}
              />
            </div>

          </div>

        </main>
      </div>

      {/* Footer */}
      <Footer />

      {/* Modals & Slide-over Drawers */}
      <ProductDetailModal
        product={activeModalProduct}
        isOpen={Boolean(selectedProductId)}
        onClose={() => setSelectedProductId(null)}
      />

      <DrawerCart
        onOpenCheckout={() => setIsCheckoutOpen(true)}
      />

      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlist}
        allProducts={products}
        onRemoveFromWishlist={toggleWishlist}
        onSelectProduct={(id) => setSelectedProductId(id)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

    </div>
  );
}
