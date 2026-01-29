import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { useContactForm } from "@/hooks/useContactForm";

const patriciaPortraitFallback = new URL(
  "../../assets/patricia-portrait.png?w=900&format=png&quality=80",
  import.meta.url
).href;
const patriciaPortraitWebp = new URL(
  "../../assets/patricia-portrait.png?w=480;720;900&format=webp&quality=75&as=srcset",
  import.meta.url
).href;
const patriciaPortraitPng = new URL(
  "../../assets/patricia-portrait.png?w=480;720;900&format=png&quality=80&as=srcset",
  import.meta.url
).href;

const ContactFormSection = () => {
  const { formData, isSubmitting, handleChange, handleSubmit } = useContactForm();

  return (
    <section className="bg-cream pt-16 pb-0">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="font-sans text-4xl md:text-5xl lg:text-6xl text-navy font-bold mb-4">
            Pretende Comprar ou Vender?
          </h2>
          <p className="text-navy/70 text-base max-w-3xl mx-auto">
            Se pretende comprar ou vender um imóvel, preencha o formulário abaixo e entrarei em contacto consigo o mais brevemente possível. Estou pronta para ajudá-lo(a) em cada etapa do processo, garantindo uma experiência simples, segura e eficiente.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-end max-w-6xl mx-auto">
          {/* Form */}
          <motion.form 
            onSubmit={handleSubmit} 
            className="space-y-5 pb-12"
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="grid sm:grid-cols-2 gap-5">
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

            <div className="grid sm:grid-cols-2 gap-5">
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
                rows={4}
                disabled={isSubmitting}
                className="border-navy/30 bg-transparent focus:border-navy resize-none"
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

          {/* Image - positioned at bottom */}
          <motion.div 
            className="hidden lg:flex justify-center items-end"
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <picture>
              <source
                srcSet={patriciaPortraitWebp}
                type="image/webp"
                sizes="(min-width: 1024px) 384px, 100vw"
              />
              <source
                srcSet={patriciaPortraitPng}
                type="image/png"
                sizes="(min-width: 1024px) 384px, 100vw"
              />
              <img
                src={patriciaPortraitFallback}
                alt="Patrícia Fava"
                className="w-full max-w-sm object-contain rounded-lg"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
