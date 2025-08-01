import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight, Shield, Truck, HeartHandshake } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';

const Landing = () => {
  const { products, loading } = useProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-0">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-4 sm:left-10 w-16 h-16 sm:w-32 sm:h-32 bg-gradient-to-br from-luxury-200/30 to-luxury-400/30 rounded-full blur-xl animate-float"></div>
          <div className="absolute top-40 right-4 sm:right-20 w-12 h-12 sm:w-24 sm:h-24 bg-gradient-to-br from-pearl-300/40 to-pearl-500/40 rounded-full blur-lg animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-32 left-1/4 w-20 h-20 sm:w-40 sm:h-40 bg-gradient-to-br from-luxury-300/20 to-luxury-600/20 rounded-full blur-2xl animate-float" style={{animationDelay: '4s'}}></div>
        </div>
        
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
          style={{
            backgroundImage: 'linear-gradient(135deg, rgba(0,0,0,0.3) 0%, rgba(139, 69, 19, 0.2) 50%, rgba(0,0,0,0.4) 100%), url(https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)',
          }}
        />
        
        <div className="relative z-10 text-center text-white max-w-5xl mx-auto animate-fade-in">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 sm:px-6 bg-white/10 backdrop-blur-sm rounded-full text-xs sm:text-sm font-medium tracking-wider uppercase border border-white/20 overflow-hidden relative group">
              <span className="relative z-10">Joyería Artesanal de Lujo</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-2000 ease-out"></div>
            </span>
          </div>
          
          <h1 className="font-playfair text-4xl sm:text-6xl md:text-8xl font-bold mb-6 sm:mb-8 leading-tight px-4 sm:px-0">
            Elegancia en
            <span className="block bg-gradient-to-r from-luxury-300 via-luxury-400 to-luxury-500 bg-clip-text text-transparent animate-scale-pulse mt-2">
              Plata Pura
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-3xl mb-8 sm:mb-12 text-gray-100 max-w-3xl mx-auto leading-relaxed font-light px-4 sm:px-0">
            Descubre nuestra colección exclusiva de joyería en plata, diseñada para realzar tu belleza natural
          </p>
          
          <div className="flex flex-col gap-4 sm:gap-6 sm:flex-row justify-center items-center px-4 sm:px-0">
            <Link
              to="/catalog"
              className="bg-gradient-to-r from-luxury-500 via-luxury-600 to-luxury-700 text-white px-8 py-4 sm:px-10 sm:py-5 rounded-full font-semibold text-base sm:text-lg hover:from-luxury-600 hover:to-luxury-800 transition-all duration-500 transform hover:scale-110 hover:shadow-luxury-lg inline-flex items-center justify-center group relative overflow-hidden w-full sm:w-auto min-h-[56px] active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <span className="relative z-10">
              Explorar Colección
              </span>
              <ArrowRight className="ml-2 sm:ml-3 w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-2 transition-transform duration-300 relative z-10" />
            </Link>
            
            <Link
              to="/catalog?category=nuevos"
              className="border-2 border-white/80 text-white px-8 py-4 sm:px-10 sm:py-5 rounded-full font-semibold text-base sm:text-lg hover:bg-white hover:text-luxury-800 transition-all duration-500 transform hover:scale-110 backdrop-blur-sm hover:shadow-luxury relative overflow-hidden group w-full sm:w-auto min-h-[56px] active:scale-95"
            >
              <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              <span className="relative z-10">
              Ver Nuevos Arrivals
              </span>
            </Link>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-gentle hidden sm:block">
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-pearl-50 via-white to-luxury-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(237, 137, 54, 0.1) 0%, transparent 50%), 
                             radial-gradient(circle at 75% 75%, rgba(192, 192, 192, 0.1) 0%, transparent 50%)`
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-luxury-700 to-luxury-900 bg-clip-text text-transparent mb-4">
              ¿Por qué elegir Santa Platána?
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-luxury-400 to-luxury-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            <div className="text-center group relative">
              <div className="bg-gradient-to-br from-white to-pearl-50 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-luxury group-hover:shadow-luxury-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 border border-pearl-200">
                <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-luxury-600 group-hover:text-luxury-700 transition-colors duration-300" />
              </div>
              <h3 className="font-playfair text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gray-900 group-hover:text-luxury-700 transition-colors duration-300">Calidad Garantizada</h3>
              <p className="text-gray-600 leading-relaxed text-base sm:text-lg px-4 sm:px-0">Plata 925 certificada con garantía de por vida en todos nuestros productos</p>
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-br from-luxury-400 to-luxury-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
            </div>
            
            <div className="text-center group relative">
              <div className="bg-gradient-to-br from-white to-pearl-50 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-luxury group-hover:shadow-luxury-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 border border-pearl-200">
                <Truck className="w-8 h-8 sm:w-10 sm:h-10 text-luxury-600 group-hover:text-luxury-700 transition-colors duration-300" />
              </div>
              <h3 className="font-playfair text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gray-900 group-hover:text-luxury-700 transition-colors duration-300">Envío Gratuito</h3>
              <p className="text-gray-600 leading-relaxed text-base sm:text-lg px-4 sm:px-0">Envío gratuito en compras superiores a $1,500 MXN en todo México</p>
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-br from-luxury-400 to-luxury-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
            </div>
            
            <div className="text-center group relative">
              <div className="bg-gradient-to-br from-white to-pearl-50 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-luxury group-hover:shadow-luxury-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 border border-pearl-200">
                <HeartHandshake className="w-8 h-8 sm:w-10 sm:h-10 text-luxury-600 group-hover:text-luxury-700 transition-colors duration-300" />
              </div>
              <h3 className="font-playfair text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gray-900 group-hover:text-luxury-700 transition-colors duration-300">Atención Personalizada</h3>
              <p className="text-gray-600 leading-relaxed text-base sm:text-lg px-4 sm:px-0">Nuestro equipo de expertos te ayuda a encontrar la pieza perfecta</p>
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-br from-luxury-400 to-luxury-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 sm:py-24 bg-white relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-luxury-400 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-luxury-400 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-block mb-4">
              <span className="text-xs sm:text-sm font-medium text-luxury-600 tracking-widest uppercase bg-luxury-50 px-3 py-2 sm:px-4 rounded-full">Colección Destacada</span>
            </div>
            <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-luxury-800 to-gray-900 bg-clip-text text-transparent mb-4 sm:mb-6">
              Productos Destacados
            </h2>
            <div className="w-24 sm:w-32 h-1 bg-gradient-to-r from-luxury-400 via-luxury-600 to-luxury-400 mx-auto rounded-full mb-4 sm:mb-6"></div>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
              Descubre nuestras piezas más populares, cuidadosamente seleccionadas por su belleza y calidad excepcional
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-16">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center">
            <Link
              to="/catalog"
              className="bg-gradient-to-r from-gray-900 via-luxury-900 to-gray-900 text-white px-8 py-4 sm:px-12 rounded-full font-semibold hover:from-luxury-800 hover:to-luxury-900 transition-all duration-500 inline-flex items-center group shadow-luxury hover:shadow-luxury-lg transform hover:scale-105 relative overflow-hidden text-base sm:text-lg w-full sm:w-auto justify-center min-h-[56px] active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <span className="relative z-10">
              Ver Toda la Colección
              </span>
              <ArrowRight className="ml-2 sm:ml-3 w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-2 transition-transform duration-300 relative z-10" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold text-gray-900 mb-4">
              Lo que Dicen Nuestras Clientas
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "María González",
                review: "La calidad de la plata es excepcional. Mi collar favorito ha mantenido su brillo después de meses de uso diario. Excelente servicio desde Tesistán.",
                rating: 5,
                image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
              },
              {
                name: "Ana Rodríguez",
                review: "El servicio al cliente es increíble. Me ayudaron a elegir el regalo perfecto para mi hija. Entrega rápida a Guadalajara.",
                rating: 5,
                image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
              },
              {
                name: "Carla Pérez",
                review: "Diseños únicos y elegantes. Siempre recibo cumplidos cuando uso mis piezas de Santa Platána. Una joya de Tesistán.",
                rating: 5,
                image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <div className="flex text-yellow-500">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.review}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gradient-to-br from-gray-900 via-luxury-900 to-gray-800 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(237, 137, 54, 0.3) 0%, transparent 50%), 
                             radial-gradient(circle at 75% 75%, rgba(192, 192, 192, 0.2) 0%, transparent 50%)`
          }}></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-luxury hover:shadow-glow-gold transition-all duration-500 hover:scale-110 hover:rotate-3">
              <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </div>
          </div>
          
          <h2 className="font-playfair text-4xl font-bold mb-4">
            ¡Síguenos en Instagram!
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Descubre nuestras últimas creaciones, looks inspiradores y contenido exclusivo de joyería artesanal
          </p>
          
          <div className="flex flex-col items-center gap-6">
            <a
              href="https://www.instagram.com/santa_plata_na/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 text-white px-8 py-4 sm:px-12 sm:py-5 rounded-full font-bold text-lg sm:text-xl hover:from-pink-600 hover:via-purple-600 hover:to-orange-600 transition-all duration-500 transform hover:scale-110 shadow-luxury hover:shadow-glow-gold inline-flex items-center gap-3 group relative overflow-hidden min-h-[56px] active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <svg className="w-6 h-6 sm:w-7 sm:h-7 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span className="relative z-10">@santa_plata_na</span>
            </a>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center max-w-2xl">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="text-2xl sm:text-3xl font-bold text-luxury-300 mb-1">✨</div>
                <p className="text-sm text-gray-300">Nuevas colecciones</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="text-2xl sm:text-3xl font-bold text-luxury-300 mb-1">📸</div>
                <p className="text-sm text-gray-300">Looks inspiradores</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="text-2xl sm:text-3xl font-bold text-luxury-300 mb-1">💎</div>
                <p className="text-sm text-gray-300">Contenido exclusivo</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">SP</span>
                </div>
                <span className="font-playfair text-xl font-bold">Santa Platána</span>
              </div>
              <p className="text-gray-400">
                Joyería de plata de alta calidad para la mujer moderna y elegante.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4">Navegación</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/" className="hover:text-white transition-colors">Inicio</Link></li>
                <li><Link to="/catalog" className="hover:text-white transition-colors">Catálogo</Link></li>
                <li><Link to="/catalog?category=anillos" className="hover:text-white transition-colors">Anillos</Link></li>
                <li><Link to="/catalog?category=collares" className="hover:text-white transition-colors">Collares</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4">Servicio al Cliente</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Envíos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Devoluciones</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Garantía</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4">Contacto</h3>
              <div className="text-gray-400 space-y-2">
                <p>📧 contacto@santaplatana.mx</p>
                <p>📱 +52 33 1234 5678</p>
                <p>📍 Tesistán, Zapopan, Jalisco, México</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Santa Platána. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;