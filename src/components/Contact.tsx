import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="iletisim" className="py-20 sm:py-32 bg-gradient-to-br from-navy/5 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-navy mb-4">
            İletişim
          </h2>
          <p className="text-slate text-lg max-w-2xl mx-auto">
            Çocuğunuzun sağlığı için bugün bizimle iletişime geçin
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-sage/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-sage" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-navy text-lg mb-2">Adres</h3>
                  <p className="text-slate leading-relaxed">
                    Servergazi Mah. Şehit Öğrt. Yusuf Batur Cad. No:5 Daire:7
                    <br />
                    (Yürüyüş Yolu File Market Üzeri)
                    <br />
                    Merkezefendi/Denizli
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-navy text-lg mb-2">Telefon</h3>
                  <a
                    href="tel:05544144148"
                    className="text-sage text-xl font-semibold hover:underline"
                  >
                    0 554 414 41 48
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-amber-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-navy text-lg mb-2">Çalışma Saatleri</h3>
                  <div className="text-slate space-y-1">
                    <p>Hafta İçi: 09:00 - 19:00</p>
                    <p>Cumartesi: 09:00 - 14:00</p>
                    <p className="text-sm text-slate/70 mt-2">
                      Acil durumlar için lütfen arayınız
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-sage to-sage/80 rounded-2xl p-6 sm:p-8 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="text-white" size={24} />
                </div>
                <h3 className="font-semibold text-white text-lg">Hızlı Randevu</h3>
              </div>
              <p className="text-white/90 mb-4">
                WhatsApp üzerinden hızlı ve kolay randevu alın
              </p>
              <a
                href="https://wa.me/905544144148"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-white text-sage px-6 py-3 rounded-full hover:bg-white/90 transition-all font-semibold shadow-lg"
              >
                WhatsApp ile Mesaj Gönder
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-2xl overflow-hidden shadow-lg h-[500px] lg:h-full min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3146.123456789!2d29.0873!3d37.7765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzM1LjQiTiAyOcKwMDUnMTQuMyJF!5e0!3m2!1str!2str!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dr. Okan Yıldız Muayenehane Konumu"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
