import { motion } from 'framer-motion';
import { Heart, Users } from 'lucide-react';

export default function PersonalTouch() {
  return (
    <section className="py-20 sm:py-32 bg-gradient-to-br from-navy/5 to-sage/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="bg-gradient-to-br from-sage to-sage/80 p-8 sm:p-12 flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-white/20 backdrop-blur-sm rounded-full mb-6">
                    <Heart size={40} className="text-white" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-4">
                    Hekimden Öte
                    <br />
                    Bir Baba
                  </h3>
                  <div className="flex items-center justify-center gap-2 text-white/90">
                    <Users size={20} />
                    <span className="text-sm font-medium">Evli, 3 Çocuk Babası</span>
                  </div>
                </div>
              </div>

              <div className="p-8 sm:p-12 flex items-center">
                <div>
                  <div className="w-12 h-1 bg-gold rounded-full mb-6" />
                  <p className="text-navy text-lg sm:text-xl leading-relaxed font-serif">
                    "Evli ve 3 çocuk babası olan Dr. Okan Yıldız, her hastasına{' '}
                    <span className="font-semibold text-sage">
                      kendi evladına gösterdiği özen ve hassasiyetle
                    </span>{' '}
                    yaklaşmaktadır."
                  </p>
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-slate text-sm italic">
                      Çocuklarınızın sağlığı, bizim en büyük önceliğimiz. Her aile, en iyi
                      bakımı hak eder.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
