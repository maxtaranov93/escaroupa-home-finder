import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import remaxVanguardLogo from "../../assets/remax-vanguard-logo.png";
import heroBg from "../../assets/hero-bg-novo.svg";
import heroBgMobile from "../../assets/hero-bg-mobile.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-end justify-center overflow-hidden pb-20 sm:pb-28 md:pb-32">
      {/* Background Image - SVG hero */}
      <div className="absolute inset-0">
        {/* Mobile/Tablet background */}
        <img
          src={heroBgMobile}
          alt=""
          className="w-full h-full object-cover object-[50%_20%] md:object-[25%_100%] lg:hidden"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        {/* Desktop background */}
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover object-[45%_100%] xl:object-[40%_100%] hidden lg:block"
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

          {/* RE/MAX Vanguard Logo + Button centered together */}
          <motion.div 
            className="flex flex-col items-center gap-6 md:gap-8"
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
