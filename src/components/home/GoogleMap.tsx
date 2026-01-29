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
            Av. Sá da Bandeira 43-47, 3000-351 Coimbra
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
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3046.5!2d-8.4298!3d40.2085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd22f908b68c5555%3A0x5555555555555555!2sAv.%20S%C3%A1%20da%20Bandeira%2043-47%2C%203000-351%20Coimbra!5e0!3m2!1spt-PT!2spt!4v1700000000000!5m2!1spt-PT!2spt"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização RE/MAX Best Selection Coimbra"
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
            href="https://www.google.com/maps/search/?api=1&query=Av.+S%C3%A1+da+Bandeira+43-47,+3000-351+Coimbra"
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
