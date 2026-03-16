import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF9F6] shadow-md'
          : 'bg-white/30 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-navy">
              Dr. Okan Yıldız
            </h1>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('hakkimda')}
              className="text-navy hover:text-sage transition-colors font-medium"
            >
              Hakkımda
            </button>
            <button
              onClick={() => scrollToSection('hizmetler')}
              className="text-navy hover:text-sage transition-colors font-medium"
            >
              Hizmetler
            </button>
            <button
              onClick={() => scrollToSection('iletisim')}
              className="text-navy hover:text-sage transition-colors font-medium"
            >
              İletişim
            </button>
            <a
              href="tel:05544144148"
              className="flex items-center gap-2 bg-white text-sage px-6 py-2.5 rounded-full hover:bg-sage hover:text-white transition-all shadow-md hover:shadow-lg border-2 border-sage"
            >
              <Phone size={18} />
              <span className="font-medium">Ara</span>
            </a>
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-navy"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-[#FAF9F6] border-t border-gray-200"
        >
          <nav className="container mx-auto px-4 py-6 flex flex-col space-y-4">
            <button
              onClick={() => scrollToSection('hakkimda')}
              className="text-navy hover:text-sage transition-colors font-medium text-left py-2"
            >
              Hakkımda
            </button>
            <button
              onClick={() => scrollToSection('hizmetler')}
              className="text-navy hover:text-sage transition-colors font-medium text-left py-2"
            >
              Hizmetler
            </button>
            <button
              onClick={() => scrollToSection('iletisim')}
              className="text-navy hover:text-sage transition-colors font-medium text-left py-2"
            >
              İletişim
            </button>
            <a
              href="tel:05544144148"
              className="flex items-center justify-center gap-2 bg-sage text-white px-6 py-3 rounded-full hover:bg-sage/90 transition-all shadow-md mt-2 border-2 border-sage"
            >
              <Phone size={18} />
              <span className="font-medium">Ara</span>
            </a>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
}
