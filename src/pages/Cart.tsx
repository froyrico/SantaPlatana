import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pearl-50 via-white to-luxury-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md mx-auto">
          <div className="relative mb-8">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-luxury-100 to-luxury-200 rounded-full flex items-center justify-center mx-auto shadow-luxury">
              <ShoppingBag className="w-10 h-10 sm:w-12 sm:h-12 text-luxury-600" />
            </div>
            <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-luxury-400 to-luxury-600 rounded-full animate-pulse"></div>
          </div>
          <h2 className="font-playfair text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-900 to-luxury-800 bg-clip-text text-transparent mb-4 sm:mb-6">
            Tu carrito está vacío
          </h2>
          <p className="text-gray-600 mb-8 sm:mb-10 text-base sm:text-lg leading-relaxed">
            Descubre nuestra hermosa colección de joyería en plata
          </p>
          <Link
            to="/catalog"
            className="bg-gradient-to-r from-luxury-500 to-luxury-600 text-white px-8 py-4 sm:px-10 rounded-full font-semibold hover:from-luxury-600 hover:to-luxury-700 transition-all duration-500 inline-block transform hover:scale-105 shadow-luxury hover:shadow-luxury-lg w-full sm:w-auto min-h-[56px] flex items-center justify-center active:scale-95"
          >
            Explorar Productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pearl-50 via-white to-luxury-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-luxury-800 bg-clip-text text-transparent mb-4">
          Carrito de Compras
          </h1>
          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-luxury-400 to-luxury-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-luxury overflow-hidden border border-pearl-200">
              {cartItems.map((item, index) => (
                <div key={`${item.id}-${Math.random()}`} className={`flex flex-col sm:flex-row items-start sm:items-center p-4 sm:p-8 border-b border-pearl-200 last:border-b-0 hover:bg-luxury-50/30 transition-colors duration-300 gap-4 sm:gap-0 ${index === 0 ? 'rounded-t-2xl' : ''} ${index === cartItems.length - 1 ? 'rounded-b-2xl' : ''}`}>
                  <div className="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 sm:mr-6">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-full h-full object-cover rounded-xl shadow-md"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-playfair text-lg sm:text-xl font-bold text-gray-900 mb-2">
                      {item.name}
                    </h3>
                    <p className="text-luxury-600 text-sm mb-3 capitalize font-medium bg-luxury-50 px-2 py-1 rounded-full inline-block">{item.category}</p>
                    <p className="text-lg sm:text-xl font-bold bg-gradient-to-r from-gray-900 to-luxury-800 bg-clip-text text-transparent">
                      ${item.price.toLocaleString('es-MX')} MXN
                    </p>
                  </div>

                  <div className="flex items-center justify-between w-full sm:w-auto sm:space-x-4">
                    <div className="flex items-center border-2 border-pearl-300 rounded-xl overflow-hidden shadow-inner-luxury order-2 sm:order-1">
                      <button
                        onClick={() => updateQuantity(item.id, Math.max(0, item.quantity - 1))}
                        className="p-2 sm:p-3 hover:bg-luxury-100 transition-colors duration-300 text-luxury-600 hover:text-luxury-700 active:scale-95"
                      >
                        <Minus className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                      <span className="px-4 py-2 sm:px-6 sm:py-3 border-x-2 border-pearl-300 min-w-[60px] sm:min-w-[80px] text-center font-bold text-base sm:text-lg bg-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 sm:p-3 hover:bg-luxury-100 transition-colors duration-300 text-luxury-600 hover:text-luxury-700 active:scale-95"
                      >
                        <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 sm:p-3 text-red-500 hover:bg-red-50 rounded-full transition-all duration-300 hover:scale-110 shadow-md hover:shadow-lg order-1 sm:order-2 active:scale-95"
                    >
                      <Trash2 className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-white to-pearl-50 rounded-2xl shadow-luxury p-6 sm:p-8 sticky top-24 border border-pearl-200">
              <h2 className="font-playfair text-xl sm:text-2xl font-bold bg-gradient-to-r from-gray-900 to-luxury-800 bg-clip-text text-transparent mb-6 sm:mb-8 text-center">
                Resumen del Pedido
              </h2>

              <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600 text-base sm:text-lg">Subtotal</span>
                  <span className="font-bold text-base sm:text-lg">${getTotalPrice().toLocaleString('es-MX')} MXN</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600 text-base sm:text-lg">Envío</span>
                  <span className="font-bold text-green-600 text-base sm:text-lg">Gratis</span>
                </div>
                <div className="border-t-2 border-luxury-200 pt-4 sm:pt-6">
                  <div className="flex justify-between items-center">
                    <span className="text-lg sm:text-xl font-bold text-gray-900">Total</span>
                    <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-luxury-600 to-luxury-800 bg-clip-text text-transparent">
                      ${getTotalPrice().toLocaleString('es-MX')} MXN
                    </span>
                  </div>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full bg-gradient-to-r from-luxury-500 to-luxury-600 text-white py-4 px-6 sm:px-8 rounded-full font-bold hover:from-luxury-600 hover:to-luxury-700 transition-all duration-500 block text-center mb-4 sm:mb-6 transform hover:scale-105 shadow-luxury hover:shadow-luxury-lg text-base sm:text-lg min-h-[56px] flex items-center justify-center active:scale-95"
              >
                Proceder al Pago
              </Link>

              <Link
                to="/catalog"
                className="w-full border-2 border-luxury-300 text-luxury-700 py-4 px-6 sm:px-8 rounded-full font-bold hover:bg-luxury-50 hover:border-luxury-400 transition-all duration-500 block text-center text-base sm:text-lg min-h-[56px] flex items-center justify-center active:scale-95"
              >
                Continuar Comprando
              </Link>

              {/* Shipping Info */}
              <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-gradient-to-br from-luxury-50 to-pearl-100 rounded-xl border border-luxury-200">
                <h4 className="font-bold text-gray-900 mb-3 sm:mb-4 text-base sm:text-lg">Información de Envío</h4>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Envío gratis en compras superiores a $1,500 MXN</li>
                  <li>• Entrega de 2-5 días hábiles</li>
                  <li>• Empaque de regalo gratuito</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;