import React, { useState, useEffect } from 'react';
import { Star, Check, Minus, Plus, X, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import logoImg from '../../assets/logo-512.png';

export default function ProductDetailModal({ product, isOpen, onClose }) {
  const { addToCart } = useCart();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColorwayIdx, setSelectedColorwayIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('Large');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    if (product) {
      setActiveImageIdx(0);
      setSelectedColorwayIdx(0);
      setSelectedSize(product.sizes?.[0] || 'Medium');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const activeColorway = product.colorways?.[selectedColorwayIdx] || product.colorways?.[0];
  const images = activeColorway?.angles || [
    { url: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80', label: 'Front' },
  ];
  const mainImage = images[activeImageIdx]?.url || images[0]?.url;

  const discountPercent = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleAddToCart = () => {
    addToCart(product, selectedSize, activeColorway, quantity);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-white rounded-4xl sm:rounded-5xl p-6 sm:p-10 shadow-2xl z-10 max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-neutral-100 text-black/60 hover:text-black transition-colors cursor-pointer z-20"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Breadcrumb with Logo Beside the Link */}
        <div className="text-xs text-neutral-500 mb-6 flex items-center gap-2">
          <a href="/" className="flex items-center gap-1.5 text-neutral-700 hover:text-black transition-colors no-underline">
            <img src={logoImg} alt="AETHER" className="w-4 h-4 rounded-xs object-cover inline" />
            <span className="font-medium">Home</span>
          </a>
          <span>&gt;</span>
          <a href="?tab=products" className="text-neutral-700 hover:text-black transition-colors no-underline">
            Shop
          </a>
          <span>&gt;</span>
          <span className="font-semibold text-black capitalize">{product.category}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Images Gallery (7 cols on lg) */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            
            {/* 3 Vertical Thumbnails Strip on Left */}
            <div className="flex sm:flex-col gap-3 shrink-0 overflow-x-auto sm:overflow-visible">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-20 h-24 sm:w-24 sm:h-28 rounded-2xl overflow-hidden bg-[#F0EEED] p-1 border-2 transition-all shrink-0 cursor-pointer ${
                    activeImageIdx === idx ? 'border-black' : 'border-transparent hover:border-black/30'
                  }`}
                >
                  <img src={img.url} alt={img.label} className="w-full h-full object-cover rounded-xl" />
                </button>
              ))}
            </div>

            {/* Big Main Image Container (#F0EEED) */}
            <div className="flex-1 aspect-square sm:aspect-[4/5] rounded-3xl bg-[#F0EEED] p-6 flex items-center justify-center overflow-hidden">
              <img
                src={mainImage}
                alt={product.name}
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>

          </div>

          {/* Right Side: Product Details & Controls (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div>
              <h2 className="font-integral text-2xl sm:text-4xl font-black text-black uppercase leading-tight mb-2">
                {product.name}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex text-[#FFC633]">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${
                        s <= Math.round(product.rating)
                          ? 'fill-[#FFC633] text-[#FFC633]'
                          : 'text-neutral-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-black/60">
                  {product.rating}/5 ({product.reviewsCount} reviews)
                </span>
              </div>
            </div>

            {/* Price & Discount */}
            <div className="flex items-center gap-3">
              <span className="font-integral font-black text-2xl sm:text-3xl text-black">
                ${product.price}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="font-integral font-black text-2xl sm:text-3xl text-black/40 line-through">
                  ${product.originalPrice}
                </span>
              )}
              {discountPercent && (
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FF33331A] text-[#FF3333]">
                  -{discountPercent}%
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-black/60 leading-relaxed font-normal">
              {product.description}
            </p>

            {/* Select Colors */}
            {product.colorways && product.colorways.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-black/10">
                <span className="text-xs font-medium text-black/60 block">Select Colors</span>
                <div className="flex items-center gap-3">
                  {product.colorways.map((cw, idx) => {
                    const isSelected = selectedColorwayIdx === idx;
                    return (
                      <button
                        key={cw.id}
                        onClick={() => {
                          setSelectedColorwayIdx(idx);
                          setActiveImageIdx(0);
                        }}
                        className="w-9 h-9 rounded-full border border-black/15 flex items-center justify-center cursor-pointer transition-transform hover:scale-110 shadow-sm"
                        style={{ backgroundColor: cw.hex }}
                        title={cw.name}
                      >
                        {isSelected && <Check className="w-4 h-4 text-white filter drop-shadow" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Choose Size */}
            <div className="space-y-3 pt-4 border-t border-black/10">
              <span className="text-xs font-medium text-black/60 block">Choose Size</span>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes?.map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-6 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-black text-white'
                          : 'bg-[#F0F0F0] text-black/60 hover:bg-neutral-200'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper + Add to Cart Button */}
            <div className="flex items-center gap-4 pt-4 border-t border-black/10">
              <div className="flex items-center bg-[#F0F0F0] rounded-full px-4 py-3">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-1 text-black hover:text-black/60 cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-semibold text-sm px-4 select-none">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="p-1 text-black hover:text-black/60 cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 bg-black hover:bg-neutral-800 text-white font-medium text-sm rounded-full transition-all shadow-md active:scale-95 cursor-pointer"
              >
                Add to Cart
              </button>
            </div>

          </div>

        </div>

        {/* Tabs: Product Details | Rating & Reviews | FAQs */}
        <div className="mt-12 pt-8 border-t border-black/10">
          <div className="flex justify-around border-b border-black/10 text-center text-sm sm:text-base font-normal">
            <button
              onClick={() => setActiveTab('details')}
              className={`pb-4 cursor-pointer transition-colors ${
                activeTab === 'details' ? 'font-semibold text-black border-b-2 border-black' : 'text-black/60'
              }`}
            >
              Product Details
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-4 cursor-pointer transition-colors ${
                activeTab === 'reviews' ? 'font-semibold text-black border-b-2 border-black' : 'text-black/60'
              }`}
            >
              Rating & Reviews
            </button>
            <button
              onClick={() => setActiveTab('faqs')}
              className={`pb-4 cursor-pointer transition-colors ${
                activeTab === 'faqs' ? 'font-semibold text-black border-b-2 border-black' : 'text-black/60'
              }`}
            >
              FAQs
            </button>
          </div>

          <div className="pt-6 text-sm text-black/70 leading-relaxed max-w-3xl">
            {activeTab === 'details' && (
              <ul className="space-y-2 list-disc pl-5">
                {product.specs?.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            )}
            {activeTab === 'reviews' && (
              <div className="space-y-3">
                <p>Rated <strong>{product.rating} / 5.0</strong> by verified purchasers.</p>
                <p className="italic">"Exceptionally well-tailored. Fits true to size with premium drape."</p>
              </div>
            )}
            {activeTab === 'faqs' && (
              <div className="space-y-3">
                <p><strong>Shipping:</strong> Standard 2-3 business day delivery. Complimentary on orders over $250.</p>
                <p><strong>Returns:</strong> 30-day return policy for unworn items in original packaging.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
