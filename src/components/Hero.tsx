import { motion } from 'framer-motion';
import { MessageCircle, Award, Phone, GraduationCap, Users, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FAF9F6] to-white overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(135,169,107,0.08),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(212,175,55,0.06),transparent_40%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 bg-sage text-white px-5 py-2.5 rounded-full shadow-md mb-8">
              <Award size={18} />
              <span className="text-sm font-semibold">Uzman Çocuk Doktoru</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-navy mb-6 leading-tight">
              Çeyrek Asırlık Tecrübe,
              <br />
              <span className="font-extrabold text-gold">Baba Şefkatiyle</span> Çocuk Sağlığı
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-10"
          >
            <p className="text-xl sm:text-2xl text-navy font-serif mb-2 font-semibold">
              Uzm. Dr. Okan Yıldız
            </p>
            <p className="text-lg text-slate font-medium">
              28 Yıllık Hekimlik Deneyimi
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href="https://wa.me/905544144148"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full hover:bg-[#20BD5A] transition-all shadow-lg hover:shadow-xl hover:scale-105 font-semibold text-lg"
            >
              <MessageCircle size={22} className="group-hover:rotate-12 transition-transform" />
              WhatsApp Randevu
            </a>
            <a
              href="tel:05544144148"
              className="flex items-center gap-3 bg-navy text-white px-8 py-4 rounded-full hover:bg-navy/90 transition-all shadow-lg hover:shadow-xl font-semibold text-lg"
            >
              <Phone size={22} />
              Hemen Ara
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
          >
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-sage/20 to-sage/10 flex items-center justify-center mx-auto mb-4">
                <GraduationCap size={28} className="text-sage" />
              </div>
              <div className="text-4xl font-bold text-navy mb-2">28</div>
              <div className="text-slate text-sm font-medium">Yıllık Deneyim</div>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold/20 to-gold/10 flex items-center justify-center mx-auto mb-4">
                <Users size={28} className="text-gold" />
              </div>
              <div className="text-4xl font-bold text-navy mb-2">1000+</div>
              <div className="text-slate text-sm font-medium">Mutlu Aile</div>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500/20 to-blue-500/10 flex items-center justify-center mx-auto mb-4">
                <Clock size={28} className="text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-navy mb-2">24/7</div>
              <div className="text-slate text-sm font-medium">Danışmanlık</div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-sage/40 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1.5 h-1.5 bg-sage/60 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
