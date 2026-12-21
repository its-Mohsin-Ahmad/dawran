import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Star,
  ShoppingBag,
  Heart,
  Plus,
  Minus,
  Maximize2,
  X,
  Check,
  Truck,
  ShieldCheck,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import ColorSelector from '../components/ColorSelector';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { formatPKR } from '../utils/format';

export default function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.slug === slug);

  const [selectedColor, setSelectedColor] = useState('');
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();

  useEffect(() => {
    if (product) {
      const firstColor = product.colors?.[0]?.name || 'Default';
      setSelectedColor(firstColor);
      setActiveImage(product.colors?.[0]?.image || product.images[0]);
      setQuantity(1);
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 className="font-heading text-3xl font-bold">Timepiece Not Found</h1>
        <Link
          to="/shop"
          className="inline-block mt-6 bg-[#080808] text-white px-6 py-3 rounded text-sm"
        >
          Browse All Watches
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.collection === product.collection || p.category === product.category)
  ).slice(0, 4);

  const handleColorChange = (colorName) => {
    setSelectedColor(colorName);
    const colorObj = product.colors?.find((c) => c.name === colorName);
    if (colorObj?.image) setActiveImage(colorObj.image);
    addToast(`Selected ${colorName} variant`, 'info');
  };

  const handleAddToCart = () => {
    if (!product.inStock) return;
    addToCart(product, selectedColor, quantity, true);
    addToast(`${product.name} (${selectedColor}) added to bag.`);
  };

  const handleBuyNow = () => {
    if (!product.inStock) return;
    addToCart(product, selectedColor, quantity, false);
    navigate('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumbs
        items={[
          { label: 'Shop', to: '/shop' },
          { label: product.name },
        ]}
      />

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[#EEEEEC]">
        {/* Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative bg-[#F7F7F5] rounded-2xl p-8 sm:p-12 flex items-center justify-center min-h-[380px] sm:min-h-[480px] group overflow-hidden">
            <img
              src={activeImage}
              alt={product.name}
              className="max-h-[380px] w-auto object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setFullscreenOpen(true)}
              aria-label="Fullscreen view"
              className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#080808] flex items-center justify-center shadow hover:bg-[#080808] hover:text-white transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-1">
            {product.images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImage(img)}
                className={`w-20 h-20 rounded-lg bg-[#F7F7F5] p-2 shrink-0 border transition-all ${
                  activeImage === img
                    ? 'border-[#080808] ring-1 ring-[#080808]'
                    : 'border-[#EEEEEC] hover:border-[#C9C9C9]'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[#666666]">
              <span>{product.collection} Collection</span>
              <span>SKU: {product.sku}</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#080808] mt-2">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1 text-sm font-semibold">
                <Star className="w-4 h-4 fill-[#C6A66B] text-[#C6A66B]" />
                <span>{product.rating}</span>
              </div>
              <span className="text-xs text-[#666666]">
                {product.reviewCount} reviews
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#EEEEEC] text-[#080808]">
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-heading text-3xl font-bold text-[#080808]">
              {formatPKR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-base text-[#888888] line-through">
                  {formatPKR(product.originalPrice)}
                </span>
                <span className="text-xs font-bold bg-[#C6A66B] text-[#080808] px-2 py-0.5 rounded">
                  Save {product.discount}%
                </span>
              </>
            )}
          </div>

          <p className="text-sm text-[#555555] leading-relaxed">
            {product.description}
          </p>

          {/* Color Selector */}
          <div className="pt-2">
            <div className="text-xs uppercase tracking-[0.14em] text-[#666666] mb-2.5">
              Color: <strong className="text-[#080808]">{selectedColor}</strong>
            </div>
            <ColorSelector
              colors={product.colors}
              selectedColor={selectedColor}
              onSelect={handleColorChange}
              size="lg"
            />
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#C9C9C9] rounded-lg bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3 hover:bg-[#EEEEEC]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-3 hover:bg-[#EEEEEC]"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#080808] text-[#F7F7F5] py-3.5 px-6 rounded-lg font-medium text-sm hover:bg-[#171717] disabled:bg-[#C9C9C9] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{product.inStock ? 'Add to Bag' : 'Out of Stock'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const added = toggleWishlist(product, selectedColor);
                  addToast(
                    added ? 'Saved to wishlist.' : 'Removed from wishlist.',
                    added ? 'success' : 'info'
                  );
                }}
                aria-label="Toggle wishlist"
                className={`p-3.5 rounded-lg border transition-colors ${
                  wishlisted
                    ? 'bg-[#080808] text-[#C6A66B] border-[#080808]'
                    : 'border-[#C9C9C9] text-[#080808] hover:border-[#080808]'
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="w-full py-3.5 px-6 rounded-lg bg-[#C6A66B] text-[#080808] font-semibold text-sm hover:bg-[#d4b67d] disabled:bg-[#EEEEEC] disabled:text-[#888888] transition-colors cursor-pointer"
            >
              Buy Now
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#EEEEEC] text-xs text-[#555555]">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#080808]" />
              <span>Express delivery available</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#080808]" />
              <span>2-Year Movement Warranty</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Information Tabs */}
      <div className="py-12 border-b border-[#EEEEEC]">
        <div className="flex flex-wrap gap-6 border-b border-[#EEEEEC] mb-6">
          {[
            { id: 'description', label: 'Description' },
            { id: 'specifications', label: 'Specifications' },
            { id: 'features', label: 'Features' },
            { id: 'shipping', label: 'Shipping & Returns' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-sm font-heading font-semibold border-b-2 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'border-[#080808] text-[#080808]'
                  : 'border-transparent text-[#666666] hover:text-[#080808]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="max-w-3xl text-sm text-[#444444] leading-relaxed">
          {activeTab === 'description' && <p>{product.description}</p>}
          {activeTab === 'specifications' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.entries(product.specifications).map(([key, val]) => (
                <div
                  key={key}
                  className="flex justify-between py-2 border-b border-[#EEEEEC]"
                >
                  <span className="text-[#666666]">{key}</span>
                  <span className="font-semibold text-[#080808]">{val}</span>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'features' && (
            <ul className="space-y-2.5">
              {product.features.map((f, idx) => (
                <li key={idx} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#C6A66B]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          )}
          {activeTab === 'shipping' && (
            <p>
              Orders are dispatched via express courier across Pakistan. Please review our{' '}
              <Link to="/shipping-returns" className="underline font-semibold text-[#080808]">
                Shipping &amp; Returns Policy
              </Link>{' '}
              for full details.
            </p>
          )}
        </div>
      </div>

      {/* You May Also Like */}
      {related.length > 0 && (
        <div className="pt-12">
          <h2 className="font-heading text-2xl font-bold text-[#080808] mb-6">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* Fullscreen Modal */}
      {fullscreenOpen && (
        <div
          className="fixed inset-0 z-[100] bg-[#080808]/90 flex items-center justify-center p-6"
          onClick={() => setFullscreenOpen(false)}
        >
          <button
            type="button"
            onClick={() => setFullscreenOpen(false)}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white text-[#080808] flex items-center justify-center"
            aria-label="Close fullscreen"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={activeImage}
            alt={product.name}
            className="max-h-[85vh] w-auto object-contain"
          />
        </div>
      )}
    </div>
  );
}
