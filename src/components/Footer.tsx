import { Heart, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4 text-gold">
              Dr. Okan Yıldız
            </h3>
            <p className="text-white/70 leading-relaxed mb-4">
              28 yıllık deneyim ile Denizli'de ailelerin güvenle tercih ettiği çocuk
              sağlığı uzmanı.
            </p>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Heart size={16} className="text-sage" />
              <span>Her çocuk, özel ilgiyi hak eder</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Hızlı Bağlantılar</h4>
            <ul className="space-y-3 text-white/70">
              <li>
                <button
                  onClick={() =>
                    document
                      .getElementById('hakkimda')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hover:text-sage transition-colors"
                >
                  Hakkımda
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document
                      .getElementById('hizmetler')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hover:text-sage transition-colors"
                >
                  Hizmetler
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    document
                      .getElementById('iletisim')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hover:text-sage transition-colors"
                >
                  İletişim
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">İletişim Bilgileri</h4>
            <ul className="space-y-3 text-white/70">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-sage flex-shrink-0 mt-1" />
                <a href="tel:05544144148" className="hover:text-sage transition-colors">
                  0 554 414 41 48
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-sage flex-shrink-0 mt-1" />
                <span className="text-sm">
                  Servergazi Mah. Merkezefendi/Denizli
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-sage flex-shrink-0 mt-1" />
                <span className="text-sm">Randevu için lütfen arayınız</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm text-center sm:text-left">
              © {new Date().getFullYear()} Uzm. Dr. Okan Yıldız. Tüm hakları saklıdır.
            </p>
            <p className="text-white/40 text-xs text-center sm:text-right">
              Çocuklarınızın sağlığı için her zaman yanınızdayız
            </p>
          </div>
        </div>
      </div>

      <a
        href="tel:05544144148"
        className="fixed bottom-6 right-6 w-14 h-14 bg-sage text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-sage/90 transition-all hover:scale-110 z-40 sm:hidden"
        aria-label="Hemen Ara"
      >
        <Phone size={24} />
      </a>
    </footer>
  );
}
