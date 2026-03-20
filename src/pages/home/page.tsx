import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useState(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <img 
                src="https://scontent-nrt1-1.xx.fbcdn.net/v/t39.30808-1/305980734_452943863517171_4238618210722939604_n.jpg?stp=dst-jpg_tt6&cstp=mx2000x2000&ctp=s720x720&_nc_cat=103&ccb=1-7&_nc_sid=3ab345&_nc_ohc=XIvuYu9uDt0Q7kNvwEIQI2c&_nc_oc=AdnNCqlZnjy4cGPdUIiFe-HJYkXhiCuT_e5BWXdbc4z3XLeYZ6G3-VQzRfoVJof3LUo&_nc_zt=24&_nc_ht=scontent-nrt1-1.xx&_nc_gid=2Kd8FeB74LxhDTHf_JXdDA&_nc_ss=8&oh=00_Afzpe2nQqPaJdS8_W7EBi4ICpbuma5Z4TTL5K4-v7QHLNQ&oe=69BE622E"
                alt="Purity Nail Bar"
                className="h-14 w-14 rounded-full object-cover"
              />
              <span className="ml-3 text-2xl font-bold text-rose-600" style={{ fontFamily: 'Pacifico, cursive' }}>Purity Nail Bar</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${isScrolled ? 'text-gray-700 hover:text-rose-600' : 'text-white hover:text-rose-300'}`}>Home</a>
              <a href="#services" className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${isScrolled ? 'text-gray-700 hover:text-rose-600' : 'text-white hover:text-rose-300'}`}>Services</a>
              <a href="#gallery" className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${isScrolled ? 'text-gray-700 hover:text-rose-600' : 'text-white hover:text-rose-300'}`}>Gallery</a>
              <a href="#about" className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${isScrolled ? 'text-gray-700 hover:text-rose-600' : 'text-white hover:text-rose-300'}`}>About</a>
              <a href="#contact" className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${isScrolled ? 'text-gray-700 hover:text-rose-600' : 'text-white hover:text-rose-300'}`}>Contact</a>
              <button 
                onClick={() => setShowBookingModal(true)}
                className="bg-rose-600 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-rose-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                Book Now
              </button>
            </div>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden cursor-pointer"
            >
              <i className={`ri-menu-line text-2xl ${isScrolled ? 'text-gray-700' : 'text-white'}`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <div className="px-4 pt-2 pb-4 space-y-2">
              <a href="#home" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-rose-600 hover:bg-rose-50 rounded-md cursor-pointer">Home</a>
              <a href="#services" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-rose-600 hover:bg-rose-50 rounded-md cursor-pointer">Services</a>
              <a href="#gallery" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-rose-600 hover:bg-rose-50 rounded-md cursor-pointer">Gallery</a>
              <a href="#about" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-rose-600 hover:bg-rose-50 rounded-md cursor-pointer">About</a>
              <a href="#contact" className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-rose-600 hover:bg-rose-50 rounded-md cursor-pointer">Contact</a>
              <button 
                onClick={() => setShowBookingModal(true)}
                className="w-full bg-rose-600 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-rose-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://scontent-nrt6-1.xx.fbcdn.net/v/t39.30808-6/487662629_1070903718387846_815823250671731954_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=111&ccb=1-7&_nc_sid=2a1932&_nc_ohc=4M9Bd6UldyUQ7kNvwGLmd67&_nc_oc=AdnOEcaL9q00YPIMP3fWB96d7vUJKqGHmykg3cwcqsAPXxNksuO-VyqrTwdyQm50MfY&_nc_zt=23&_nc_ht=scontent-nrt6-1.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_AfxgkDG1gYJ8-ZvvdrIq65RBJoVt4GErCPze4zBMdM671g&oe=69BE7953"
            alt="Purity Nail Bar"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/50"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 w-full max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6" style={{ fontFamily: 'Pacifico, cursive' }}>
            Purity Nail Bar
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 font-light">
            Experience Luxury Nail Care in Murfreesboro
          </p>
          <p className="text-base md:text-lg text-white/90 mb-10 max-w-2xl mx-auto">
            Full Nail Service • Facials • Waxing • Gift Certificates
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setShowBookingModal(true)}
              className="bg-rose-600 text-white px-8 py-4 rounded-full text-base font-medium hover:bg-rose-700 transition-all transform hover:scale-105 cursor-pointer whitespace-nowrap"
            >
              Book Appointment
            </button>
            <a 
              href="#services"
              className="bg-white text-rose-600 px-8 py-4 rounded-full text-base font-medium hover:bg-gray-100 transition-all transform hover:scale-105 cursor-pointer whitespace-nowrap inline-block text-center"
            >
              View Services
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-b from-white to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Indulge in our premium nail care and beauty services designed to pamper and rejuvenate
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Manicure */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://scontent-nrt6-1.xx.fbcdn.net/v/t39.30808-6/650804108_1354344533377095_6299738350457344609_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=106&ccb=1-7&_nc_sid=7b2446&_nc_ohc=XOn2oWUn6x8Q7kNvwFZF3dE&_nc_oc=Adm_i12BR4fODQxNlcDUDhknoinbgiLSIBDTRgb6gG7gHzHlPMUxe-2T9ifsNYzOmGQ&_nc_zt=23&_nc_ht=scontent-nrt6-1.xx&_nc_gid=q6emVJWDiIzghhBk4Hb48g&_nc_ss=8&oh=00_Afxju5O2_PY-V7MbdbbBphFFCrphK8sRo7TP8RIEBJzPeA&oe=69BE7527"
                  alt="Manicure Services"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-rose-100 rounded-full mb-4">
                  <i className="ri-hand-heart-line text-2xl text-rose-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Manicure Services</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Classic manicures, gel polish, French tips, nail art, and more. Our expert technicians ensure beautiful, long-lasting results.
                </p>
                <button 
                  onClick={() => setShowBookingModal(true)}
                  className="text-rose-600 font-medium text-sm hover:text-rose-700 cursor-pointer whitespace-nowrap"
                >
                  Book Now →
                </button>
              </div>
            </div>

            {/* Pedicure */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://scontent-nrt1-2.xx.fbcdn.net/v/t39.30808-6/651049449_1352168150261400_7148656368648031910_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=104&ccb=1-7&_nc_sid=14ed46&_nc_ohc=W5u7Bk61urEQ7kNvwF-4J7f&_nc_oc=AdmUwr_BcNrbVFfi5T_P4nM-zNfi6UtpAvdcnC6Z7315OOQTeRobNSStlUdbu2I-BpU&_nc_zt=23&_nc_ht=scontent-nrt1-2.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_Afyk5MujJPyCoTHW1rxEKS7p_4iZjhQF8E7Oc6pe3po32g&oe=69BE8799"
                  alt="Pedicure Services"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-rose-100 rounded-full mb-4">
                  <i className="ri-footprint-line text-2xl text-rose-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Pedicure Services</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Spa pedicures with massage, callus removal, gel polish, and nail care. Relax and rejuvenate your feet with our luxurious treatments.
                </p>
                <button 
                  onClick={() => setShowBookingModal(true)}
                  className="text-rose-600 font-medium text-sm hover:text-rose-700 cursor-pointer whitespace-nowrap"
                >
                  Book Now →
                </button>
              </div>
            </div>

            {/* Gel & Acrylic */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://scontent-nrt6-1.xx.fbcdn.net/v/t39.30808-6/650737764_1352168136928068_5780592658810912729_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=100&ccb=1-7&_nc_sid=14ed46&_nc_ohc=iFd3uT6tgpAQ7kNvwGvOKp7&_nc_oc=AdlaAu7vsZbVtxijQ5v58ZftwmFtJgCO4pKgn392it6TbhRXfWj-Bx56bzlq6OavIfs&_nc_zt=23&_nc_ht=scontent-nrt6-1.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_AfzSnjwirUzd11V8Izs7UXUKJheknhCgsCBYEapY7vdogA&oe=69BE64FD"
                  alt="Gel and Acrylic Nails"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-rose-100 rounded-full mb-4">
                  <i className="ri-sparkling-line text-2xl text-rose-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Gel & Acrylic Nails</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Professional gel and acrylic nail extensions, overlays, and enhancements. Durable, beautiful nails that last for weeks.
                </p>
                <button 
                  onClick={() => setShowBookingModal(true)}
                  className="text-rose-600 font-medium text-sm hover:text-rose-700 cursor-pointer whitespace-nowrap"
                >
                  Book Now →
                </button>
              </div>
            </div>

            {/* Nail Art */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://scontent-nrt1-2.xx.fbcdn.net/v/t39.30808-6/650377040_1352168120261403_4495531048850158586_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=101&ccb=1-7&_nc_sid=14ed46&_nc_ohc=dSCBfpFhcH4Q7kNvwGx12jJ&_nc_oc=AdkvDQb_2O5jx_QQb88fPWn_6TDUrrXMmeJvtLk2pDGIKH6-MgoL9V62JfEBxTtRB0o&_nc_zt=23&_nc_ht=scontent-nrt1-2.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_Afx2O6NssJjwCVTLnp1uJdksAu6WxVJ5tflZFjTLhQPtqg&oe=69BE6A2D"
                  alt="Nail Art"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-rose-100 rounded-full mb-4">
                  <i className="ri-palette-line text-2xl text-rose-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Nail Art & Design</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Custom nail art, intricate designs, embellishments, and creative patterns. Express your unique style with our artistic designs.
                </p>
                <button 
                  onClick={() => setShowBookingModal(true)}
                  className="text-rose-600 font-medium text-sm hover:text-rose-700 cursor-pointer whitespace-nowrap"
                >
                  Book Now →
                </button>
              </div>
            </div>

            {/* Facials */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://scontent-nrt6-1.xx.fbcdn.net/v/t39.30808-6/650348293_1352167713594777_7568422146161032383_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=100&ccb=1-7&_nc_sid=14ed46&_nc_ohc=RhK52TN1c4YQ7kNvwF-HkYb&_nc_oc=AdnQ8fO0hhpIISCrT8dZWKOxghkhg6Gho-a_HzpYnwiHhurJcNzFZP4n86bb1SgKcdY&_nc_zt=23&_nc_ht=scontent-nrt6-1.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_AfzCLFpoySTV1c8OSpa8wbnP2sPx9o4vZUm3WmCHlsy_7w&oe=69BE69FE"
                  alt="Facial Services"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-rose-100 rounded-full mb-4">
                  <i className="ri-heart-pulse-line text-2xl text-rose-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Facial Services</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Deep cleansing facials, anti-aging treatments, and skin rejuvenation. Refresh and revitalize your skin with our professional care.
                </p>
                <button 
                  onClick={() => setShowBookingModal(true)}
                  className="text-rose-600 font-medium text-sm hover:text-rose-700 cursor-pointer whitespace-nowrap"
                >
                  Book Now →
                </button>
              </div>
            </div>

            {/* Waxing */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://scontent-nrt6-1.xx.fbcdn.net/v/t39.30808-6/651217115_1352167690261446_7033172313906668409_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=100&ccb=1-7&_nc_sid=14ed46&_nc_ohc=V0wN-Nsx8JcQ7kNvwH8x0gh&_nc_oc=AdkNToO5i7ULEhTmGCErFyoCYSstSMLncayEC1pVkt2XrQRUXVfp4GzXtCnRj3bWyko&_nc_zt=23&_nc_ht=scontent-nrt6-1.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_AfyFgVEurqKCvqeCLtkkPXl8LLGCVkbxh3V-YiLm4_HOPA&oe=69BE8A76"
                  alt="Waxing Services"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-rose-100 rounded-full mb-4">
                  <i className="ri-scissors-line text-2xl text-rose-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Waxing Services</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Professional eyebrow waxing, facial waxing, and body waxing services. Smooth, hair-free skin with gentle, effective techniques.
                </p>
                <button 
                  onClick={() => setShowBookingModal(true)}
                  className="text-rose-600 font-medium text-sm hover:text-rose-700 cursor-pointer whitespace-nowrap"
                >
                  Book Now →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Work</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Browse our gallery of beautiful nail designs and satisfied clients
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <img 
                src="https://scontent-nrt6-1.xx.fbcdn.net/v/t39.30808-6/650804108_1354344533377095_6299738350457344609_n.jpg?stp=c0.169.1536.1536a_dst-jpg_s160x160_tt6&_nc_cat=106&ccb=1-7&_nc_sid=14ed46&_nc_ohc=XOn2oWUn6x8Q7kNvwFZF3dE&_nc_oc=Adm_i12BR4fODQxNlcDUDhknoinbgiLSIBDTRgb6gG7gHzHlPMUxe-2T9ifsNYzOmGQ&_nc_zt=23&_nc_ht=scontent-nrt6-1.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_Afzogvv8PSHWs1BGbhbzZT9EoePjmVZyMrpWALPFobKlSjDg&oe=69BE7527"
                alt="Nail Design 1"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <img 
                src="https://scontent-nrt1-2.xx.fbcdn.net/v/t39.30808-6/651049449_1352168150261400_7148656368648031910_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=104&ccb=1-7&_nc_sid=14ed46&_nc_ohc=W5u7Bk61urEQ7kNvwF-4J7f&_nc_oc=AdmUwr_BcNrbVFfi5T_P4nM-zNfi6UtpAvdcnC6Z7315OOQTeRobNSStlUdbu2I-BpU&_nc_zt=23&_nc_ht=scontent-nrt1-2.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_Afyk5MujJPyCoTHW1rxEKS7p_4iZjhQF8E7Oc6pe3po32g&oe=69BE8799"
                alt="Nail Design 2"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <img 
                src="https://scontent-nrt6-1.xx.fbcdn.net/v/t39.30808-6/650737764_1352168136928068_5780592658810912729_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=100&ccb=1-7&_nc_sid=14ed46&_nc_ohc=iFd3uT6tgpAQ7kNvwGvOKp7&_nc_oc=AdlaAu7vsZbVtxijQ5v58ZftwmFtJgCO4pKgn392it6TbhRXfWj-Bx56bzlq6OavIfs&_nc_zt=23&_nc_ht=scontent-nrt6-1.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_AfzSnjwirUzd11V8Izs7UXUKJheknhCgsCBYEapY7vdogA&oe=69BE64FD"
                alt="Nail Design 3"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <img 
                src="https://scontent-nrt1-2.xx.fbcdn.net/v/t39.30808-6/650377040_1352168120261403_4495531048850158586_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=101&ccb=1-7&_nc_sid=14ed46&_nc_ohc=dSCBfpFhcH4Q7kNvwGx12jJ&_nc_oc=AdkvDQb_2O5jx_QQb88fPWn_6TDUrrXMmeJvtLk2pDGIKH6-MgoL9V62JfEBxTtRB0o&_nc_zt=23&_nc_ht=scontent-nrt1-2.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_Afx2O6NssJjwCVTLnp1uJdksAu6WxVJ5tflZFjTLhQPtqg&oe=69BE6A2D"
                alt="Nail Design 4"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <img 
                src="https://scontent-nrt6-1.xx.fbcdn.net/v/t39.30808-6/650348293_1352167713594777_7568422146161032383_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=100&ccb=1-7&_nc_sid=14ed46&_nc_ohc=RhK52TN1c4YQ7kNvwF-HkYb&_nc_oc=AdnQ8fO0hhpIISCrT8dZWKOxghkhg6Gho-a_HzpYnwiHhurJcNzFZP4n86bb1SgKcdY&_nc_zt=23&_nc_ht=scontent-nrt6-1.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_AfzCLFpoySTV1c8OSpa8wbnP2sPx9o4vZUm3WmCHlsy_7w&oe=69BE69FE"
                alt="Nail Design 5"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <img 
                src="https://scontent-nrt6-1.xx.fbcdn.net/v/t39.30808-6/651217115_1352167690261446_7033172313906668409_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=100&ccb=1-7&_nc_sid=14ed46&_nc_ohc=V0wN-Nsx8JcQ7kNvwH8x0gh&_nc_oc=AdkNToO5i7ULEhTmGCErFyoCYSstSMLncayEC1pVkt2XrQRUXVfp4GzXtCnRj3bWyko&_nc_zt=23&_nc_ht=scontent-nrt6-1.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_AfyFgVEurqKCvqeCLtkkPXl8LLGCVkbxh3V-YiLm4_HOPA&oe=69BE8A76"
                alt="Nail Design 6"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <img 
                src="https://scontent-nrt1-1.xx.fbcdn.net/v/t39.30808-6/651147004_1352167683594780_2073011720626242061_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=108&ccb=1-7&_nc_sid=14ed46&_nc_ohc=WcAsGTsMa6gQ7kNvwGYRQgK&_nc_oc=AdnAj_iZiimCwI5XhKqybI18cVeiCKRxmi5iSMctIMGgt_wm3YHefUoiYpy3buaS4W0&_nc_zt=23&_nc_ht=scontent-nrt1-1.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_AfzpYdJWlVCEUSXS6Y3fiFsiylT7eHIkUP9HbUTzgzXy1A&oe=69BE731A"
                alt="Nail Design 7"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer">
              <img 
                src="https://scontent-nrt6-1.xx.fbcdn.net/v/t39.30808-6/650200132_1352167220261493_8849696515015083429_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=100&ccb=1-7&_nc_sid=14ed46&_nc_ohc=H-yku_1-DPIQ7kNvwGhsvfb&_nc_oc=AdlVuNON_T9tkrME6o-vnVuFTqsuHkOIeJX5zs3uGEoJqUfMx30Vfy7CGocmPII7pW4&_nc_zt=23&_nc_ht=scontent-nrt6-1.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_Afy6DXOa6e-X0WRunqEQIvAJPWkpPoHFXvUu1QXlfz5jeQ&oe=69BE8452"
                alt="Nail Design 8"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-rose-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">About Purity Nail Bar</h2>
              <p className="text-base text-gray-600 mb-6 leading-relaxed">
                Welcome to Purity Nail Bar, Murfreesboro's premier destination for luxury nail care and beauty services. We pride ourselves on providing exceptional service in a clean, relaxing, and welcoming environment.
              </p>
              <p className="text-base text-gray-600 mb-6 leading-relaxed">
                Our experienced and talented technicians are dedicated to delivering beautiful, long-lasting results using only premium products and the latest techniques. Whether you're looking for a classic manicure, intricate nail art, or a relaxing spa pedicure, we're here to pamper you.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="flex items-start">
                  <div className="flex items-center justify-center w-10 h-10 bg-rose-100 rounded-full mr-4 flex-shrink-0">
                    <i className="ri-star-fill text-rose-600 text-lg"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">92% Recommended</h4>
                    <p className="text-xs text-gray-600">Based on 64 reviews</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex items-center justify-center w-10 h-10 bg-rose-100 rounded-full mr-4 flex-shrink-0">
                    <i className="ri-shield-check-line text-rose-600 text-lg"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">Licensed Professionals</h4>
                    <p className="text-xs text-gray-600">Certified technicians</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex items-center justify-center w-10 h-10 bg-rose-100 rounded-full mr-4 flex-shrink-0">
                    <i className="ri-heart-line text-rose-600 text-lg"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">Premium Products</h4>
                    <p className="text-xs text-gray-600">High-quality brands</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex items-center justify-center w-10 h-10 bg-rose-100 rounded-full mr-4 flex-shrink-0">
                    <i className="ri-sparkles-line text-rose-600 text-lg"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">Clean & Safe</h4>
                    <p className="text-xs text-gray-600">Sanitized equipment</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setShowBookingModal(true)}
                className="bg-rose-600 text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-rose-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                Book Your Appointment
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://scontent-nrt6-1.xx.fbcdn.net/v/t39.30808-6/650804108_1354344533377095_6299738350457344609_n.jpg?stp=c0.169.1536.1536a_dst-jpg_s160x160_tt6&_nc_cat=106&ccb=1-7&_nc_sid=14ed46&_nc_ohc=XOn2oWUn6x8Q7kNvwFZF3dE&_nc_oc=Adm_i12BR4fODQxNlcDUDhknoinbgiLSIBDTRgb6gG7gHzHlPMUxe-2T9ifsNYzOmGQ&_nc_zt=23&_nc_ht=scontent-nrt6-1.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_Afzogvv8PSHWs1BGbhbzZT9EoePjmVZyMrpWALPFobKlSjDg&oe=69BE7527"
                  alt="Salon Interior"
                  className="w-full h-48 object-cover rounded-lg shadow-md"
                />
                <img 
                  src="https://scontent-nrt1-2.xx.fbcdn.net/v/t39.30808-6/651049449_1352168150261400_7148656368648031910_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=104&ccb=1-7&_nc_sid=14ed46&_nc_ohc=W5u7Bk61urEQ7kNvwF-4J7f&_nc_oc=AdmUwr_BcNrbVFfi5T_P4nM-zNfi6UtpAvdcnC6Z7315OOQTeRobNSStlUdbu2I-BpU&_nc_zt=23&_nc_ht=scontent-nrt1-2.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_Afyk5MujJPyCoTHW1rxEKS7p_4iZjhQF8E7Oc6pe3po32g&oe=69BE8799"
                  alt="Nail Services"
                  className="w-full h-64 object-cover rounded-lg shadow-md"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img 
                  src="https://scontent-nrt6-1.xx.fbcdn.net/v/t39.30808-6/650737764_1352168136928068_5780592658810912729_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=100&ccb=1-7&_nc_sid=14ed46&_nc_ohc=iFd3uT6tgpAQ7kNvwGvOKp7&_nc_oc=AdlaAu7vsZbVtxijQ5v58ZftwmFtJgCO4pKgn392it6TbhRXfWj-Bx56bzlq6OavIfs&_nc_zt=23&_nc_ht=scontent-nrt6-1.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_AfzSnjwirUzd11V8Izs7UXUKJheknhCgsCBYEapY7vdogA&oe=69BE64FD"
                  alt="Nail Art"
                  className="w-full h-64 object-cover rounded-lg shadow-md"
                />
                <img 
                  src="https://scontent-nrt1-2.xx.fbcdn.net/v/t39.30808-6/650377040_1352168120261403_4495531048850158586_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s160x160_tt6&_nc_cat=101&ccb=1-7&_nc_sid=14ed46&_nc_ohc=dSCBfpFhcH4Q7kNvwGx12jJ&_nc_oc=AdkvDQb_2O5jx_QQb88fPWn_6TDUrrXMmeJvtLk2pDGIKH6-MgoL9V62JfEBxTtRB0o&_nc_zt=23&_nc_ht=scontent-nrt1-2.xx&_nc_gid=e0TqWgzqtjgALQIt6PojzQ&_nc_ss=8&oh=00_Afx2O6NssJjwCVTLnp1uJdksAu6WxVJ5tflZFjTLhQPtqg&oe=69BE6A2D"
                  alt="Pedicure"
                  className="w-full h-48 object-cover rounded-lg shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Visit Us</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Come experience the Purity Nail Bar difference. We look forward to serving you!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="bg-rose-50 rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="flex items-center justify-center w-12 h-12 bg-rose-600 rounded-full mr-4 flex-shrink-0">
                      <i className="ri-map-pin-line text-white text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm mb-1">Address</h4>
                      <p className="text-sm text-gray-600">536 N Thompson Ln<br />Murfreesboro, TN, United States<br />Tennessee</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex items-center justify-center w-12 h-12 bg-rose-600 rounded-full mr-4 flex-shrink-0">
                      <i className="ri-phone-line text-white text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm mb-1">Phone</h4>
                      <a href="tel:+16152167345" className="text-sm text-gray-600 hover:text-rose-600 cursor-pointer">+1 615-216-7345</a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex items-center justify-center w-12 h-12 bg-rose-600 rounded-full mr-4 flex-shrink-0">
                      <i className="ri-global-line text-white text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm mb-1">Website</h4>
                      <a href="https://puritynailbartn.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 hover:text-rose-600 cursor-pointer">puritynailbartn.com</a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex items-center justify-center w-12 h-12 bg-rose-600 rounded-full mr-4 flex-shrink-0">
                      <i className="ri-time-line text-white text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm mb-1">Hours</h4>
                      <p className="text-sm text-gray-600">Monday - Saturday: 9:00 AM - 7:00 PM<br />Sunday: 11:00 AM - 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setShowContactModal(true)}
                className="w-full bg-rose-600 text-white px-8 py-4 rounded-full text-base font-medium hover:bg-rose-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                Send Us a Message
              </button>
            </div>

            <div className="h-96 lg:h-full rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3231.8!2d-86.3902!3d35.8456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDUwJzQ0LjIiTiA4NsKwMjMnMjQuNyJX!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Purity Nail Bar Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-rose-600 to-pink-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Pacifico, cursive' }}>Purity Nail Bar</h3>
              <p className="text-sm text-white/90 mb-4">
                Your premier destination for luxury nail care and beauty services in Murfreesboro, Tennessee.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.facebook.com/puritynailbartn" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
                  <i className="ri-facebook-fill text-lg"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
                  <i className="ri-instagram-line text-lg"></i>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-base font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#home" className="text-white/90 hover:text-white cursor-pointer">Home</a></li>
                <li><a href="#services" className="text-white/90 hover:text-white cursor-pointer">Services</a></li>
                <li><a href="#gallery" className="text-white/90 hover:text-white cursor-pointer">Gallery</a></li>
                <li><a href="#about" className="text-white/90 hover:text-white cursor-pointer">About</a></li>
                <li><a href="#contact" className="text-white/90 hover:text-white cursor-pointer">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-base font-bold mb-4">Contact Us</h4>
              <ul className="space-y-2 text-sm text-white/90">
                <li className="flex items-start">
                  <i className="ri-map-pin-line mr-2 mt-1"></i>
                  <span>536 N Thompson Ln, Murfreesboro, TN</span>
                </li>
                <li className="flex items-center">
                  <i className="ri-phone-line mr-2"></i>
                  <a href="tel:+16152167345" className="hover:text-white cursor-pointer">+1 615-216-7345</a>
                </li>
                <li className="flex items-center">
                  <i className="ri-global-line mr-2"></i>
                  <a href="https://puritynailbartn.com" target="_blank" rel="noopener noreferrer" className="hover:text-white cursor-pointer">puritynailbartn.com</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center">
            <p className="text-sm text-white/80">
              &copy; {new Date().getFullYear()} Purity Nail Bar. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowBookingModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Book Appointment</h3>
                <button onClick={() => setShowBookingModal(false)} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                  <i className="ri-close-line text-2xl"></i>
                </button>
              </div>

              <form 
                id="appointment_booking"
                data-readdy-form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const formData = new FormData(form);
                  
                  fetch('https://readdy.ai/api/form/d6sa2kdsbgrc47fimup0', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: new URLSearchParams(formData as any).toString(),
                  })
                  .then(response => {
                    if (response.ok) {
                      alert('Appointment request submitted successfully! We will contact you soon.');
                      form.reset();
                      setShowBookingModal(false);
                    } else {
                      alert('Failed to submit. Please try again.');
                    }
                  })
                  .catch(() => {
                    alert('Failed to submit. Please try again.');
                  });
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-transparent text-sm"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-transparent text-sm"
                    placeholder="Your phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-transparent text-sm"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service *</label>
                  <select 
                    name="service"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-transparent text-sm"
                  >
                    <option value="">Select a service</option>
                    <option value="Manicure">Manicure</option>
                    <option value="Pedicure">Pedicure</option>
                    <option value="Gel Nails">Gel Nails</option>
                    <option value="Acrylic Nails">Acrylic Nails</option>
                    <option value="Nail Art">Nail Art</option>
                    <option value="Facial">Facial</option>
                    <option value="Waxing">Waxing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date *</label>
                  <input 
                    type="date" 
                    name="date"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-transparent text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time *</label>
                  <input 
                    type="time" 
                    name="time"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-transparent text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                  <textarea 
                    name="notes"
                    rows={3}
                    maxLength={500}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-transparent text-sm resize-none"
                    placeholder="Any special requests or preferences..."
                  ></textarea>
                  <p className="text-xs text-gray-500 mt-1">Maximum 500 characters</p>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-rose-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-rose-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Submit Appointment Request
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowContactModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Contact Us</h3>
                <button onClick={() => setShowContactModal(false)} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                  <i className="ri-close-line text-2xl"></i>
                </button>
              </div>

              <form 
                id="contact_form"
                data-readdy-form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const formData = new FormData(form);
                  
                  fetch('https://readdy.ai/api/form/d6sa2kdsbgrc47fimupg', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: new URLSearchParams(formData as any).toString(),
                  })
                  .then(response => {
                    if (response.ok) {
                      alert('Message sent successfully! We will get back to you soon.');
                      form.reset();
                      setShowContactModal(false);
                    } else {
                      alert('Failed to send message. Please try again.');
                    }
                  })
                  .catch(() => {
                    alert('Failed to send message. Please try again.');
                  });
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-transparent text-sm"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-transparent text-sm"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input 
                    type="tel" 
                    name="phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-transparent text-sm"
                    placeholder="Your phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
                  <input 
                    type="text" 
                    name="subject"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-transparent text-sm"
                    placeholder="What is this about?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                  <textarea 
                    name="message"
                    required
                    rows={4}
                    maxLength={500}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-transparent text-sm resize-none"
                    placeholder="Your message..."
                  ></textarea>
                  <p className="text-xs text-gray-500 mt-1">Maximum 500 characters</p>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-rose-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-rose-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}