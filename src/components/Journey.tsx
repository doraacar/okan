import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Building2, Stethoscope } from 'lucide-react';

const journeySteps = [
  {
    year: '1995',
    title: 'İstanbul Üniversitesi İstanbul Tıp Fakültesi',
    subtitle: 'Mezuniyet',
    icon: GraduationCap,
  },
  {
    year: '1996 - 2000',
    title: 'İstanbul Tıp Fakültesi',
    subtitle: 'Çocuk Sağlığı ve Hastalıkları Uzmanlığı',
    icon: Stethoscope,
  },
  {
    year: '2001 - 2004',
    title: 'İstanbul Alman Hastanesi',
    subtitle: 'Çocuk Sağlığı Uzmanı',
    icon: Building2,
  },
  {
    year: '2005 - 2023',
    title: 'Denizli Özel Sağlık Hastanesi ve Çeşitli Kurumlar',
    subtitle: 'Deneyim Kazanımı',
    icon: Briefcase,
  },
  {
    year: '2023 - Günümüz',
    title: 'Kendi Özel Muayenehanesi',
    subtitle: 'Bağımsız Pratik',
    icon: Building2,
  },
];

export default function Journey() {
  return (
    <section id="hakkimda" className="py-20 sm:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-navy mb-4">
            Akademik ve Mesleki Yolculuk
          </h2>
          <p className="text-slate text-lg max-w-2xl mx-auto">
            28 yıllık deneyim ile ailelerin güvenle tercih ettiği çocuk sağlığı uzmanı
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {journeySteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative flex gap-6 sm:gap-8 pb-12 last:pb-0"
            >
              {index !== journeySteps.length - 1 && (
                <div className="absolute left-6 sm:left-8 top-16 bottom-0 w-0.5 bg-gradient-to-b from-sage/50 to-transparent" />
              )}

              <div className="relative z-10 flex-shrink-0">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-sage to-sage/80 flex items-center justify-center text-white shadow-lg">
                  <step.icon size={24} className="sm:w-7 sm:h-7" />
                </div>
              </div>

              <div className="flex-1 bg-gray-50 rounded-2xl p-6 sm:p-8 hover:shadow-lg transition-shadow">
                <div className="text-sage font-bold text-sm sm:text-base mb-2">
                  {step.year}
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-semibold text-navy mb-2">
                  {step.title}
                </h3>
                <p className="text-slate">{step.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
