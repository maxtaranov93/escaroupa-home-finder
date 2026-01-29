import { motion } from "framer-motion";
import { Phone, Instagram, Facebook, Linkedin } from "lucide-react";
import maxfinanceLogo from "@/assets/maxfinance-logo-white.png";

const CreditSection = () => {
  return (
    <section id="credito-habitacao" className="bg-navy py-16 md:py-20">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-sans text-3xl md:text-4xl lg:text-5xl text-cream font-bold mb-6">
            Ajuda na Obtenção de Crédito Habitação
          </h2>
          <p className="text-cream/80 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Em parceria com a MaxFinance Best Selection, ajudo-o(a) a obter as melhores condições de crédito habitação — <span className="text-gold font-semibold">totalmente gratuito</span> para si.
          </p>
          
          <a
            href="https://maxfinance-best-selection.intermediarioscredito.pt/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block hover:opacity-80 transition-opacity mb-6"
          >
            <img
              src={maxfinanceLogo}
              alt="MaxFinance Best Selection"
              className="h-12 md:h-16 w-auto mx-auto"
            />
          </a>

          {/* Contact */}
          <a
            href="tel:+351969831222"
            className="flex items-center justify-center gap-2 text-cream/90 hover:text-cream transition-colors text-lg mb-6"
          >
            <Phone size={20} />
            +351 969 831 222
          </a>

          {/* Social Icons */}
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://www.instagram.com/maxfinance.bestselection/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/70 hover:text-cream transition-colors p-2"
              aria-label="Instagram MaxFinance"
            >
              <Instagram size={24} />
            </a>
            <a
              href="https://www.facebook.com/maxfinancebestselection/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/70 hover:text-cream transition-colors p-2"
              aria-label="Facebook MaxFinance"
            >
              <Facebook size={24} />
            </a>
            <a
              href="https://www.linkedin.com/company/85861515"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/70 hover:text-cream transition-colors p-2"
              aria-label="LinkedIn MaxFinance"
            >
              <Linkedin size={24} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CreditSection;
