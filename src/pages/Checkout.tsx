import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cartItems, getTotalPrice } = useCart();

  const generateWhatsAppMessage = () => {
    let message = "¡Hola! Me interesa comprar los siguientes productos de Santa Platána:\n\n";
    
    cartItems.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\n`;
      message += `   Cantidad: ${item.quantity}\n`;
      message += `   Precio: $${item.price.toLocaleString('es-MX')} MXN c/u\n`;
      message += `   Subtotal: $${(item.price * item.quantity).toLocaleString('es-MX')} MXN\n\n`;
    });
    
    message += `💰 TOTAL: $${getTotalPrice().toLocaleString('es-MX')} MXN\n\n`;
    message += "¿Podrían confirmarme la disponibilidad y los detalles de envío? ¡Gracias!";
    
    return encodeURIComponent(message);
  };

  const handleWhatsAppRedirect = () => {
    const phoneNumber = "523339464907";
    const message = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Tu carrito está vacío
          </h2>
          <Link to="/catalog" className="text-yellow-600 hover:text-yellow-700">
            Continuar comprando
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pearl-50 via-white to-luxury-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/cart"
          className="inline-flex items-center text-luxury-600 hover:text-luxury-700 mb-6 sm:mb-8 transition-all duration-300 hover:scale-105 bg-luxury-50 px-3 py-2 sm:px-4 rounded-full text-sm sm:text-base active:scale-95"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
          Volver al carrito
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-16">
          {/* WhatsApp Checkout Info */}
          <div>
            <div className="text-center lg:text-left mb-8 sm:mb-12">
              <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-luxury-800 bg-clip-text text-transparent mb-4">
              Finalizar Compra por WhatsApp
              </h1>
              <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-luxury-400 to-luxury-600 mx-auto lg:mx-0 rounded-full"></div>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {/* WhatsApp Info */}
              <div className="bg-gradient-to-br from-white to-pearl-50 rounded-2xl shadow-luxury p-6 sm:p-8 border border-pearl-200">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mr-3 sm:mr-4 shadow-glow-gold">
                    <MessageCircle className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                    Compra por WhatsApp
                  </h2>
                </div>
                <p className="text-gray-600 mb-6 sm:mb-8 leading-relaxed text-base sm:text-lg">
                  Para finalizar tu compra, te conectaremos directamente con nuestro equipo de ventas 
                  a través de WhatsApp. Recibirás atención personalizada y podrás resolver todas tus dudas 
                  sobre los productos, envío y formas de pago.
                </p>
                
                <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200 rounded-xl p-4 sm:p-6 mb-6 sm:mb-8">
                  <h3 className="font-bold text-green-800 mb-3 sm:mb-4 text-base sm:text-lg">¿Qué incluye tu mensaje?</h3>
                  <ul className="text-sm text-green-700 space-y-2">
                    <li>• Lista detallada de productos seleccionados</li>
                    <li>• Cantidades y precios individuales</li>
                    <li>• Total de tu compra</li>
                    <li>• Solicitud de confirmación de disponibilidad</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-luxury-50 to-pearl-100 rounded-xl p-4 sm:p-6 border border-luxury-200">
                  <div className="flex items-center mb-4">
                    <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-luxury-600 mr-2 sm:mr-3" />
                    <span className="font-bold text-gray-900 text-base sm:text-lg">Número de WhatsApp:</span>
                  </div>
                  <p className="text-xl sm:text-2xl font-mono font-bold text-luxury-800 mb-2">+52 333 946 4907</p>
                  <p className="text-sm text-gray-600">
                    Horario de atención: Lunes a Sábado 9:00 AM - 7:00 PM
                  </p>
                </div>
              </div>

              {/* Benefits */}
              <div className="bg-gradient-to-br from-white to-pearl-50 rounded-2xl shadow-luxury p-6 sm:p-8 border border-pearl-200">
                <h3 className="font-bold text-gray-900 mb-4 sm:mb-6 text-lg sm:text-xl">Ventajas de comprar por WhatsApp</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-gradient-to-br from-luxury-500 to-luxury-600 rounded-full mt-2 mr-4 flex-shrink-0 shadow-glow-gold"></div>
                    <p className="text-gray-600 text-base sm:text-lg">Atención personalizada y asesoría experta</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-gradient-to-br from-luxury-500 to-luxury-600 rounded-full mt-2 mr-4 flex-shrink-0 shadow-glow-gold"></div>
                    <p className="text-gray-600 text-base sm:text-lg">Confirmación inmediata de disponibilidad</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-gradient-to-br from-luxury-500 to-luxury-600 rounded-full mt-2 mr-4 flex-shrink-0 shadow-glow-gold"></div>
                    <p className="text-gray-600 text-base sm:text-lg">Múltiples opciones de pago (transferencia, depósito, efectivo)</p>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-gradient-to-br from-luxury-500 to-luxury-600 rounded-full mt-2 mr-4 flex-shrink-0 shadow-glow-gold"></div>
                    <p className="text-gray-600 text-base sm:text-lg">Seguimiento en tiempo real de tu pedido</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleWhatsAppRedirect}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 sm:py-5 px-6 sm:px-8 rounded-full font-bold hover:from-green-600 hover:to-green-700 transition-all duration-500 flex items-center justify-center text-lg sm:text-xl shadow-luxury hover:shadow-luxury-lg transform hover:scale-105 relative overflow-hidden group min-h-[56px] active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 mr-3 sm:mr-4 relative z-10" />
                <span className="relative z-10">Continuar por WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-gradient-to-br from-white to-pearl-50 rounded-2xl shadow-luxury p-6 sm:p-8 sticky top-24 border border-pearl-200">
              <h2 className="font-playfair text-xl sm:text-2xl font-bold bg-gradient-to-r from-gray-900 to-luxury-800 bg-clip-text text-transparent mb-6 sm:mb-8 text-center">
                Resumen del Pedido
              </h2>

              <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
                {cartItems.map((item, index) => (
                  <div key={`${item.id}-${Math.random()}`} className={`flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 rounded-xl hover:bg-luxury-50/50 transition-colors duration-300 ${index !== cartItems.length - 1 ? 'border-b border-pearl-200' : ''}`}>
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl shadow-md flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 text-base sm:text-lg mb-1 line-clamp-1">{item.name}</h4>
                      <p className="text-sm text-luxury-600 font-medium">Cantidad: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-base sm:text-lg bg-gradient-to-r from-gray-900 to-luxury-800 bg-clip-text text-transparent flex-shrink-0">
                      ${(item.price * item.quantity).toLocaleString('es-MX')} MXN
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t-2 border-luxury-200 pt-4 sm:pt-6 space-y-3 sm:space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-base sm:text-lg">Subtotal</span>
                  <span className="font-bold text-base sm:text-lg">${getTotalPrice().toLocaleString('es-MX')} MXN</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-base sm:text-lg">Envío</span>
                  <span className="font-bold text-green-600 text-base sm:text-lg">A consultar</span>
                </div>
                <div className="flex justify-between items-center text-lg sm:text-xl font-bold pt-3 sm:pt-4 border-t-2 border-luxury-200">
                  <span className="text-gray-900">Total</span>
                  <span className="bg-gradient-to-r from-luxury-600 to-luxury-800 bg-clip-text text-transparent">
                    ${getTotalPrice().toLocaleString('es-MX')} MXN
                  </span>
                </div>
              </div>
              
              <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-gradient-to-br from-luxury-50 to-pearl-100 rounded-xl border border-luxury-200">
                <p className="text-sm text-luxury-800 leading-relaxed">
                  <strong>Nota:</strong> El costo de envío se calculará según tu ubicación 
                  y será confirmado por nuestro equipo de ventas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;