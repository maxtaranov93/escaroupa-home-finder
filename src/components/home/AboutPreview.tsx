import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
const patriciaPortraitFallback = new URL(
  "../../assets/patricia-portrait-2.png?w=1200&format=png&quality=80",
  import.meta.url
).href;
const patriciaPortraitWebp = new URL(
  "../../assets/patricia-portrait-2.png?w=600;900;1200&format=webp&quality=75&as=srcset",
  import.meta.url
).href;
const patriciaPortraitPng = new URL(
  "../../assets/patricia-portrait-2.png?w=600;900;1200&format=png&quality=80&as=srcset",
  import.meta.url
).href;

const AboutPreview = () => {
  return (
    <section className="bg-navy py-16 lg:py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <motion.div 
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            <picture>
              <source
                srcSet={patriciaPortraitWebp}
                type="image/webp"
                sizes="(min-width: 1024px) 512px, 90vw"
              />
              <source
                srcSet={patriciaPortraitPng}
                type="image/png"
                sizes="(min-width: 1024px) 512px, 90vw"
              />
              <img
                src={patriciaPortraitFallback}
                alt="Patrícia Fava"
                className="w-full max-w-lg mx-auto lg:mx-0 rounded-lg shadow-2xl"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </motion.div>

          {/* Content */}
          <motion.div 
            className="order-1 lg:order-2 lg:pl-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="font-sans text-4xl md:text-5xl lg:text-6xl text-cream font-bold mb-8">
              Fica a saber sobre mim
            </h2>
            
            <p className="text-cream/80 text-sm uppercase tracking-[0.15em] font-semibold mb-6">
              Consultora Imobiliária na RE/MAX Vanguard · Equipa Fava do Lar
            </p>

            <div className="space-y-5 text-cream/80 leading-relaxed mb-8">
              <p>
                Sou a Patrícia Fava, consultora imobiliária na RE/MAX Vanguard em Portimão. Faço parte da equipa Fava do Lar, onde trabalhamos com dedicação para ajudar os nossos clientes a encontrar a casa dos seus sonhos no Algarve.
              </p>
              <p>
                Com experiência no mercado imobiliário algarvio, acompanho cada cliente de forma personalizada, garantindo transparência e profissionalismo em todas as etapas do processo de compra ou venda.
              </p>
              <p>
                Se procura comprar, vender ou avaliar um imóvel em Portimão ou no Algarve, estou aqui para ajudar.
              </p>
              <p className="font-medium text-cream">
                Tem um imóvel para vender? Fale comigo.
              </p>
            </div>

            <Button variant="hero" size="lg" asChild>
              <Link to="/contacto">Contacta-me</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
