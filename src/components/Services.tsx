import { motion } from 'framer-motion';
import { Baby, Activity, Droplet, Utensils } from 'lucide-react';

const services = [
  {
    icon: Activity,
    title: 'Sağlam Çocuk Takibi',
    description:
      'Doğumdan itibaren düzenli kontroller ile çocuğunuzun gelişimini adım adım izliyoruz.',
    color: 'from-sage/20 to-sage/10',
    iconColor: 'text-sage',
  },
  {
    icon: Baby,
    title: 'Yenidoğan İzlemi',
    description:
      'İlk günlerden itibaren bebeğinizin sağlıklı gelişimi için özenle takip ediyoruz.',
    color: 'from-blue-500/20 to-blue-500/10',
    iconColor: 'text-blue-600',
  },
  {
    icon: Droplet,
    title: 'Alerji Takibi',
    description:
      'Gıda ve çevre alerjilerinde uzman teşhis ve tedavi ile çocuğunuzu destekliyoruz.',
    color: 'from-purple-500/20 to-purple-500/10',
    iconColor: 'text-purple-600',
  },
  {
    icon: Utensils,
    title: 'Beslenme ve Gelişim',
    description:
      'Yaşa uygun beslenme önerileri ve gelişim takibi ile sağlıklı büyümeyi destekliyoruz.',
    color: 'from-amber-500/20 to-amber-500/10',
    iconColor: 'text-amber-600',
  },
];

export default function Services() {
  return (
    <section id="hizmetler" className="py-20 sm:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-navy mb-4">
            Hizmetlerimiz
          </h2>
          <p className="text-slate text-lg max-w-2xl mx-auto">
            Çocuğunuzun sağlığı için kapsamlı ve uzman bakım hizmetleri
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100"
            >
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <service.icon size={32} className={service.iconColor} />
              </div>

              <h3 className="text-xl font-serif font-semibold text-navy mb-3">
                {service.title}
              </h3>

              <p className="text-slate leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a
            href="https://wa.me/905544144148"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-navy text-white px-8 py-4 rounded-full hover:bg-navy/90 transition-all shadow-lg hover:shadow-xl font-medium text-lg"
          >
            Detaylı Bilgi İçin Randevu Alın
          </a>
        </motion.div>
      </div>
    </section>
  );
}
