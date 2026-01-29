import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { useContactForm } from "@/hooks/useContactForm";
import PageTransition from "@/components/PageTransition";
import GoogleReviews from "@/components/home/GoogleReviews";
import GoogleMap from "@/components/home/GoogleMap";
import { Phone, Instagram, Facebook, Linkedin } from "lucide-react";
import maxfinanceLogo from "@/assets/maxfinance-logo-white.png";
const danielPortraitFallback = new URL(
  "../assets/daniel-portrait.png?w=900&format=png&quality=80",
  import.meta.url
).href;
const danielPortraitWebp = new URL(
  "../assets/daniel-portrait.png?w=480;720;900&format=webp&quality=75&as=srcset",
  import.meta.url
).href;
const danielPortraitPng = new URL(
  "../assets/daniel-portrait.png?w=480;720;900&format=png&quality=80&as=srcset",
  import.meta.url
).href;

const Contacto = () => {
  const { formData, isSubmitting, handleChange, handleSubmit } = useContactForm();

  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        <main>
          {/* Form Section */}
          <section className="bg-cream pt-32 pb-0 min-h-screen">
            <div className="container mx-auto px-6">
              <motion.div 
                className="text-center mb-16"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl text-navy font-bold mb-6">
                  Pretende Comprar ou Vender?
                </h1>
                <p className="text-navy/70 text-lg max-w-3xl mx-auto">
                  Se pretende comprar ou vender um imóvel, preencha o formulário abaixo e entrarei em contacto consigo o mais brevemente possível. Estou pronto para ajudá-lo(a) em cada etapa do processo, garantindo uma experiência simples, segura e eficiente.
                </p>
              </motion.div>

              <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                {/* Form */}
                <motion.form 
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-navy font-medium mb-2">
                        Primeiro Nome <span className="text-red-500">*</span>
                      </label>
                      <Input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                        className="border-navy/30 bg-transparent focus:border-navy"
                      />
                    </div>
                    <div>
                      <label className="block text-navy font-medium mb-2">
                        Último Nome <span className="text-red-500">*</span>
                      </label>
                      <Input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                        className="border-navy/30 bg-transparent focus:border-navy"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-navy font-medium mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                        className="border-navy/30 bg-transparent focus:border-navy"
                      />
                    </div>
                    <div>
                      <label className="block text-navy font-medium mb-2">
                        Telemóvel <span className="text-red-500">*</span>
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                        className="border-navy/30 bg-transparent focus:border-navy"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-navy font-medium mb-2">
                      Comprar/Vender <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                      className="w-full h-10 px-3 border border-navy/30 rounded-md bg-transparent focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20 disabled:opacity-50"
                    >
                      <option value="">Selecione uma opção</option>
                      <option value="comprar">Comprar</option>
                      <option value="vender">Vender</option>
                      <option value="ambos">Ambos</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-navy font-medium mb-2">
                      Mensagem
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      disabled={isSubmitting}
                      className="border-navy/30 bg-transparent focus:border-navy resize-none"
                      placeholder="Descreva o que procura ou o imóvel que pretende vender..."
                    />
                  </div>

                  <Button 
                    type="submit" 
                    variant="navy" 
                    size="lg" 
                    className="w-full sm:w-auto"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "A ENVIAR..." : "ENVIAR"}
                  </Button>
                </motion.form>

                {/* Image */}
                <motion.div 
                  className="hidden lg:flex justify-center items-end"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  <picture>
                    <source
                      srcSet={danielPortraitWebp}
                      type="image/webp"
                      sizes="(min-width: 1024px) 448px, 100vw"
                    />
                    <source
                      srcSet={danielPortraitPng}
                      type="image/png"
                      sizes="(min-width: 1024px) 448px, 100vw"
                    />
                    <img
                      src={danielPortraitFallback}
                      alt="Daniel Escaroupa"
                      className="w-full max-w-md"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Credit Section */}
          <section className="bg-navy py-16 md:py-20">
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

                <a
                  href="tel:+351969831222"
                  className="flex items-center justify-center gap-2 text-cream/90 hover:text-cream transition-colors text-lg mb-6"
                >
                  <Phone size={20} />
                  +351 969 831 222
                </a>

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

          <GoogleReviews />
          <GoogleMap />
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default Contacto;
