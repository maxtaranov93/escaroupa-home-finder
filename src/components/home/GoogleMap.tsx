import { motion } from "framer-motion";

const GoogleMap = () => {
  return (
    <section className="bg-navy py-16 md:py-20">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-sans text-3xl md:text-4xl text-white font-bold mb-4">
            Localização
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Av. João Paulo II, 8500-780 Portimão
          </p>
        </motion.div>

        <motion.div
          className="max-w-5xl mx-auto rounded-xl overflow-hidden shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1600!2d-8.53674!3d37.13658!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1b29db8ef42cf5%3A0x400ebbde490a4d0!2sFAVA%20DO%20LAR%20-%20REMAX%20Vanguard!5e0!3m2!1spt-PT!2spt!4v1700000000000!5m2!1spt-PT!2spt"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização RE/MAX Vanguard Portimão"
            className="w-full"
          />
        </motion.div>

        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <a
            href="https://www.google.com/maps/search/?api=1&query=Av.+Jo%C3%A3o+Paulo+II,+8500-780+Portim%C3%A3o"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors font-medium"
          >
            Abrir no Google Maps →
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default GoogleMap;
