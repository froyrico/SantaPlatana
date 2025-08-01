import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  layout?: 'grid' | 'list';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, layout = 'grid' }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  if (layout === 'list') {
    return (
      <Link to={`/product/${product.id}`}>
        <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200">
          <div className="flex flex-col sm:flex-row">
            <div className="w-full h-48 sm:w-48 sm:h-48 flex-shrink-0">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 p-4 sm:p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-playfair text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  className="text-gray-400 hover:text-red-500 transition-colors p-2 sm:p-0"
                >
                  <Heart className="w-5 h-5" />
                </button>
              </div>
              
              <p className="text-gray-600 mb-4 line-clamp-2 text-sm sm:text-base">{product.description}</p>
              
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-500 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(product.rating || 0) ? 'fill-current' : ''}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500">({product.reviews || 0} reseñas)</span>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xl sm:text-2xl font-bold text-gray-900">
                    ${product.price.toLocaleString('es-MX')} MXN
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-500 line-through ml-2">
                      ${product.originalPrice.toLocaleString('es-MX')} MXN
                    </span>
                  )}
                </div>
                
                <button
                  onClick={handleAddToCart}
                  className="bg-yellow-600 text-white px-4 py-2 sm:px-6 rounded-full hover:bg-yellow-700 transition-colors duration-200 flex items-center gap-2 justify-center w-full sm:w-auto min-h-[44px] active:scale-95"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Agregar
                </button>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-white rounded-2xl shadow-luxury hover:shadow-luxury-lg transition-all duration-500 overflow-hidden group border border-pearl-200 hover:border-luxury-300 transform hover:scale-105 hover:-rotate-1 relative active:scale-95">
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 z-10"></div>
        
        <div className="relative overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-64 sm:h-72 object-cover group-hover:scale-110 transition-transform duration-700"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {product.isNew && (
            <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-gradient-to-r from-luxury-500 to-luxury-600 text-white text-xs font-semibold px-2 py-1 sm:px-3 sm:py-1.5 rounded-full shadow-glow-gold animate-pulse-slow">
              Nuevo
            </span>
          )}
          {product.originalPrice && (
            <span className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-semibold px-2 py-1 sm:px-3 sm:py-1.5 rounded-full shadow-lg">
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
            </span>
          )}
          
          {/* Overlay with actions */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center sm:hidden">
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 flex gap-2 sm:gap-3">
              <button
                onClick={handleAddToCart}
                className="bg-white/90 backdrop-blur-sm text-gray-900 p-2 sm:p-3 rounded-full hover:bg-luxury-600 hover:text-white transition-all duration-300 shadow-luxury hover:shadow-glow-gold transform hover:scale-110 active:scale-95"
              >
                <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className="bg-white/90 backdrop-blur-sm text-gray-900 p-2 sm:p-3 rounded-full hover:bg-red-500 hover:text-white transition-all duration-300 shadow-luxury transform hover:scale-110 active:scale-95"
              >
                <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="p-4 sm:p-6 relative">
          <h3 className="font-playfair text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3 line-clamp-1 group-hover:text-luxury-700 transition-colors duration-300">
            {product.name}
          </h3>
          
          <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2 leading-relaxed">{product.description}</p>
          
          <div className="flex items-center mb-3 sm:mb-4">
            <div className="flex text-luxury-500 mr-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 sm:w-4 sm:h-4 ${i < Math.floor(product.rating || 0) ? 'fill-current' : ''} transition-colors duration-300`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500 font-medium">({product.reviews || 0})</span>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0">
            <div>
              <span className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-gray-900 to-luxury-800 bg-clip-text text-transparent">
                ${product.price.toLocaleString('es-MX')} MXN
              </span>
              {product.originalPrice && (
                <span className="text-xs sm:text-sm text-gray-400 line-through block font-medium">
                  ${product.originalPrice.toLocaleString('es-MX')} MXN
                </span>
              )}
            </div>
            
            <span className="text-xs text-luxury-700 bg-luxury-50 px-2 py-1 sm:px-3 sm:py-1.5 rounded-full capitalize font-semibold border border-luxury-200 self-start sm:self-auto">
              {product.category}
            </span>
          </div>
          
          {/* Mobile Action Buttons */}
          <div className="flex gap-2 mt-4 sm:hidden">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-luxury-600 text-white py-3 rounded-full hover:bg-luxury-700 transition-colors duration-200 flex items-center justify-center gap-2 font-semibold active:scale-95"
            >
              <ShoppingCart className="w-4 h-4" />
              Agregar
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="p-3 border-2 border-luxury-300 text-luxury-600 rounded-full hover:bg-luxury-50 transition-colors duration-200 active:scale-95"
            >
              <Heart className="w-4 h-4" />
            </button>
          </div>
          
          {/* Decorative corner */}
          <div className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-tl from-luxury-100 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;