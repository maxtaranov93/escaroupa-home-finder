import { Building2, ClipboardCheck, Handshake, Settings } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Building2,
    title: "Acompanhamento Personalizado",
    description: "Acompanho cada etapa e dou orientação clara para decisões seguras.",
  },
  {
    icon: ClipboardCheck,
    title: "Avaliação Clara e Transparente",
    description: "Faço análises objetivas e explico os valores de forma simples.",
  },
  {
    icon: Handshake,
    title: "Negociação Estratégica",
    description: "Defendo os teus interesses e garanto as melhores condições possíveis.",
  },
  {
    icon: Settings,
    title: "Processo Sem Complicações",
    description: "Trato da burocracia e coordeno tudo para que o processo seja sem stress.",
  },
];

const ServicesSection = () => {
  return (
    <section className="bg-cream py-16 lg:py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="font-sans text-4xl md:text-5xl lg:text-6xl text-navy font-bold mb-4">
            Porquê trabalhar comigo?
          </h2>
          <p className="text-navy/70 text-base max-w-2xl mx-auto">
            Comprometo-me a tornar o teu processo mais simples e seguro.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-navy rounded-2xl p-6 text-center group hover:bg-navy-light transition-colors duration-300 border border-navy-light"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ y: -5, transition: { duration: 0.15 } }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 mb-5 text-cream/80">
                <service.icon size={40} strokeWidth={1.5} />
              </div>
              <h3 className="font-sans font-bold text-lg text-cream mb-3">
                {service.title}
              </h3>
              <p className="text-cream/70 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;