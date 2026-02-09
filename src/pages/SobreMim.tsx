import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Target, Handshake, Star } from "lucide-react";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";

import premioGold from "@/assets/premio-gold-2025.svg";
import premio100 from "@/assets/premio-100-2025.svg";
import premioPresidente from "@/assets/premio-presidente-2025.svg";
import premioExecutive from "@/assets/premio-executive-2025.svg";

const patriciaPortrait = new URL("../assets/patricia-portrait-3.png?w=600&format=webp&quality=80", import.meta.url).href;

const SobreMim = () => {
  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        <main>
          {/* Hero Section */}
          <section className="bg-navy pt-32 pb-20 lg:py-32 lg:pt-40">
            <div className="container mx-auto px-6">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Image */}
                <motion.div 
                  className="order-2 lg:order-1"
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                >
                  <div className="relative">
                    <img
                      src={patriciaPortrait}
                      alt="Patrícia Fava"
                      className="w-full max-w-lg mx-auto lg:mx-0 rounded-lg shadow-2xl"
                    />
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div 
                  className="order-1 lg:order-2"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                >
                  <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl text-cream font-bold mb-10">
                    Sobre Mim
                  </h1>

                  <div className="space-y-6 text-cream/85 leading-relaxed text-lg">
                    <p>
                      Chamo-me Patrícia Fava, sou consultora imobiliária na RE/MAX Vanguard em Portimão e lidero a equipa Fava do Lar.
                    </p>
                    
                    <p>
                      Acredito que cada cliente merece um acompanhamento dedicado, por isso trabalho de forma próxima, clara e sempre orientada aos teus objetivos.
                    </p>

                    <p>
                      Com experiência no mercado imobiliário algarvio, desenvolvi uma abordagem assente na análise, na comunicação e na negociação estratégica, para que cada decisão seja tomada com confiança.
                    </p>

                    <p>
                      O meu compromisso é simplificar o processo, reduzir a burocracia e garantir que tenhas sempre a melhor experiência possível, seja qual for a fase em que te encontras.
                    </p>

                    <p className="font-medium text-cream">
                      Se procuras alguém que realmente te acompanhe, esclareça e defenda os teus interesses, estou aqui para te ajudar a alcançar o resultado que desejas.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Awards Section */}
          <section className="bg-cream py-20">
            <div className="container mx-auto px-6">
              <motion.h2 
                className="font-sans text-3xl md:text-4xl text-navy font-bold text-center mb-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                Prémios & Reconhecimentos
              </motion.h2>
              <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 lg:gap-24">
                {[
                  { src: premioGold, alt: "Prémio Gold 2025" },
                  { src: premio100, alt: "Prémio 100% 2025" },
                  { src: premioPresidente, alt: "Prémio Presidente 2025" },
                  { src: premioExecutive, alt: "Prémio Executive 2025" },
                ].map((award, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <img 
                      src={award.src} 
                      alt={award.alt} 
                      className="h-32 md:h-40 lg:h-44 w-auto"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="bg-navy py-20">
            <div className="container mx-auto px-6">
              <motion.h2 
                className="font-sans text-4xl md:text-5xl text-cream font-bold text-center mb-16"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                Os Meus Valores
              </motion.h2>
              <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                {[
                  { icon: Target, title: "Transparência", desc: "Comunicação clara e honesta em todas as etapas do processo." },
                  { icon: Handshake, title: "Compromisso", desc: "Dedicação total aos objetivos e interesses de cada cliente." },
                  { icon: Star, title: "Excelência", desc: "Procuro sempre os melhores resultados com máxima eficiência." },
                ].map((value, index) => (
                  <motion.div 
                    key={index}
                    className="text-center p-8"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-6">
                      <value.icon className="text-gold" size={32} />
                    </div>
                    <h3 className="text-xl font-sans font-bold text-cream mb-4">{value.title}</h3>
                    <p className="text-cream/70">{value.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default SobreMim;
