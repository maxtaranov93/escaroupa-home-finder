import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
const remaxVanguardLogo = new URL("../../assets/remax-vanguard-logo.png?w=200&format=webp&quality=80", import.meta.url).href;

const heroBg = new URL(
  "../../assets/patricia-hero-bg.svg",
  import.meta.url
).href;

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-end justify-center overflow-hidden pb-20 sm:pb-28 md:pb-32">
      {/* Background Image - SVG hero */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover object-[center_top] md:object-top"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-navy/50" />

      {/* Content - positioned at bottom */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.h1 
            className="font-sans text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-cream font-bold mb-4 md:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Patrícia Fava
          </motion.h1>
          
          <motion.p 
            className="text-cream/90 text-base sm:text-lg md:text-xl tracking-[0.2em] sm:tracking-[0.3em] uppercase font-light mb-8 md:mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Fava do Lar
          </motion.p>

          {/* RE/MAX Vanguard Logo */}
          <motion.div 
            className="flex items-center justify-center mb-8 md:mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <img 
              src={remaxVanguardLogo} 
              alt="RE/MAX Vanguard" 
              className="h-14 sm:h-16 md:h-20 w-auto"
              loading="eager"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <Button variant="hero" size="lg" asChild>
              <Link to="/contacto">Contacta-me</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
