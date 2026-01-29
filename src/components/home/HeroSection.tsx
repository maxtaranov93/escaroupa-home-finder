import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
const remaxLogo = new URL("../../assets/remax-logo.png?w=96&format=webp&quality=72", import.meta.url).href;

const heroBgFallback = new URL(
  "../../assets/daniel-hero-bg.png?w=1920&format=png&quality=80",
  import.meta.url
).href;
const heroBgWebp = new URL(
  "../../assets/daniel-hero-bg.png?w=768;1280;1920&format=webp&quality=75&as=srcset",
  import.meta.url
).href;
const heroBgPng = new URL(
  "../../assets/daniel-hero-bg.png?w=768;1280;1920&format=png&quality=80&as=srcset",
  import.meta.url
).href;

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-end justify-center overflow-hidden pb-20 sm:pb-28 md:pb-32">
      {/* Background Image - responsive + compressed */}
      <div className="absolute inset-0">
        <picture>
          <source
            srcSet={heroBgWebp}
            type="image/webp"
            sizes="100vw"
          />
          <source
            srcSet={heroBgPng}
            type="image/png"
            sizes="100vw"
          />
          <img
            src={heroBgFallback}
            alt=""
            className="w-full h-full object-cover object-[center_top] md:object-top"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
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
            Daniel Escaroupa
          </motion.h1>
          
          <motion.p 
            className="text-cream/90 text-base sm:text-lg md:text-xl tracking-[0.2em] sm:tracking-[0.3em] uppercase font-light mb-8 md:mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Nº1 em Coimbra
          </motion.p>

          {/* RE/MAX Logo */}
          <motion.div 
            className="flex items-center justify-center mb-8 md:mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <img 
              src={remaxLogo} 
              alt="RE/MAX Best Selection" 
              className="h-12 sm:h-14 md:h-16 w-auto"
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