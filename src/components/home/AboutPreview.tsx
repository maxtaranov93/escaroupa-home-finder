import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
const danielNightCityFallback = new URL(
  "../../assets/daniel-night-city.png?w=1200&format=png&quality=80",
  import.meta.url
).href;
const danielNightCityWebp = new URL(
  "../../assets/daniel-night-city.png?w=600;900;1200&format=webp&quality=75&as=srcset",
  import.meta.url
).href;
const danielNightCityPng = new URL(
  "../../assets/daniel-night-city.png?w=600;900;1200&format=png&quality=80&as=srcset",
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
                srcSet={danielNightCityWebp}
                type="image/webp"
                sizes="(min-width: 1024px) 512px, 90vw"
              />
              <source
                srcSet={danielNightCityPng}
                type="image/png"
                sizes="(min-width: 1024px) 512px, 90vw"
              />
              <img
                src={danielNightCityFallback}
                alt="Daniel Escaroupa"
                className="w-full max-w-lg mx-auto lg:mx-0"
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
              Mais de 500 imóveis vendidos. Líder em volume de negócios em Coimbra!
            </p>

            <div className="space-y-5 text-cream/80 leading-relaxed mb-8">
              <p>
                Com um histórico comprovado de resultados, conquistei o N.º 1 em volume de negócios nos anos 2021, 2022 e 2023 no distrito de Coimbra e 2024 no concelho de Coimbra. Sou também o N.º 1 em vendas de moradias na região de Coimbra.
              </p>
              <p>
                Com um percurso marcado por resultados consistentes, destaco-me também com o prémio de carreira Hall of Fame em 2023, que representa mais de um milhão de dólares em volume de vendas.
              </p>
              <p>
                Se é proprietário e procura resultados reais, está no sítio certo. Quer vender o seu imóvel com segurança, transparência e o melhor retorno possível?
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