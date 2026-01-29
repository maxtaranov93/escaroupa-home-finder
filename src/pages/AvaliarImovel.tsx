import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Phone, Instagram, Facebook, Linkedin } from "lucide-react";

const propertyTypes = [
  "Apartamento",
  "Moradia",
  "Terreno",
  "Loja/Comércio",
  "Escritório",
  "Armazém",
  "Outro",
];

const AvaliarImovel = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    propertyType: "",
    address: "",
    area: "",
    bedrooms: "",
    bathrooms: "",
    yearBuilt: "",
    condition: "",
    additionalInfo: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: {
          firstName: formData.name.split(" ")[0],
          lastName: formData.name.split(" ").slice(1).join(" ") || "-",
          email: formData.email,
          phone: formData.phone,
          type: "Avaliação de Imóvel",
          message: `
PEDIDO DE AVALIAÇÃO DE IMÓVEL

Tipo de Imóvel: ${formData.propertyType}
Morada: ${formData.address}
Área (m²): ${formData.area}
Quartos: ${formData.bedrooms || "N/A"}
Casas de Banho: ${formData.bathrooms || "N/A"}
Ano de Construção: ${formData.yearBuilt || "N/A"}
Estado: ${formData.condition || "N/A"}

Informações Adicionais:
${formData.additionalInfo || "Nenhuma"}
          `.trim(),
        },
      });

      if (error) throw error;

      toast.success("Pedido enviado com sucesso! Entraremos em contacto brevemente.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        propertyType: "",
        address: "",
        area: "",
        bedrooms: "",
        bathrooms: "",
        yearBuilt: "",
        condition: "",
        additionalInfo: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Erro ao enviar o pedido. Por favor, tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        <main>
          <section className="bg-cream pt-32 pb-20 min-h-screen">
            <div className="container mx-auto px-6">
              <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl text-navy font-bold mb-6">
                  Avaliar o Meu Imóvel
                </h1>
                <p className="text-navy/70 text-lg max-w-3xl mx-auto mb-4">
                  Preencha o formulário abaixo com os detalhes do seu imóvel e receba uma avaliação gratuita e sem compromisso. Entrarei em contacto consigo com a minha análise.
                </p>
                <p className="text-navy/60 text-base max-w-2xl mx-auto mb-4">
                  Precisa de ajuda com o crédito habitação? Através da parceria com a{" "}
                  <a
                    href="https://maxfinance-best-selection.intermediarioscredito.pt/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-navy font-semibold hover:underline"
                  >
                    MaxFinance Best Selection
                  </a>
                  , posso ajudá-lo(a) a obter as melhores condições — totalmente gratuito.
                </p>
                
                {/* MaxFinance Contact */}
                <div className="flex flex-col items-center gap-3">
                  <a
                    href="tel:+351969831222"
                    className="flex items-center gap-2 text-navy/80 hover:text-navy transition-colors"
                  >
                    <Phone size={18} />
                    +351 969 831 222
                  </a>
                  <div className="flex items-center gap-3">
                    <a
                      href="https://www.instagram.com/maxfinance.bestselection/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy/60 hover:text-navy transition-colors"
                      aria-label="Instagram MaxFinance"
                    >
                      <Instagram size={20} />
                    </a>
                    <a
                      href="https://www.facebook.com/maxfinancebestselection/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy/60 hover:text-navy transition-colors"
                      aria-label="Facebook MaxFinance"
                    >
                      <Facebook size={20} />
                    </a>
                    <a
                      href="https://www.linkedin.com/company/85861515"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy/60 hover:text-navy transition-colors"
                      aria-label="LinkedIn MaxFinance"
                    >
                      <Linkedin size={20} />
                    </a>
                  </div>
                </div>
              </motion.div>

              <motion.form
                onSubmit={handleSubmit}
                className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-navy/10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {/* Personal Info */}
                <h2 className="text-xl font-sans font-bold text-navy mb-6">Dados Pessoais</h2>
                <div className="grid sm:grid-cols-2 gap-6 mb-8">
                  <div>
                    <label className="block text-navy font-medium mb-2">
                      Nome Completo <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                      className="border-navy/30 bg-transparent focus:border-navy"
                    />
                  </div>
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
                  <div className="sm:col-span-2">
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

                {/* Property Info */}
                <h2 className="text-xl font-sans font-bold text-navy mb-6">Detalhes do Imóvel</h2>
                <div className="grid sm:grid-cols-2 gap-6 mb-8">
                  <div>
                    <label className="block text-navy font-medium mb-2">
                      Tipo de Imóvel <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                      className="w-full h-10 px-3 border border-navy/30 rounded-md bg-transparent focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20 disabled:opacity-50 font-sans"
                    >
                      <option value="">Selecione uma opção</option>
                      {propertyTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-navy font-medium mb-2">
                      Área (m²) <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="number"
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                      placeholder="Ex: 120"
                      className="border-navy/30 bg-transparent focus:border-navy"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-navy font-medium mb-2">
                      Morada Completa <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                      placeholder="Rua, número, código postal, localidade"
                      className="border-navy/30 bg-transparent focus:border-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-navy font-medium mb-2">Quartos</label>
                    <Input
                      type="number"
                      name="bedrooms"
                      value={formData.bedrooms}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      placeholder="Ex: 3"
                      className="border-navy/30 bg-transparent focus:border-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-navy font-medium mb-2">Casas de Banho</label>
                    <Input
                      type="number"
                      name="bathrooms"
                      value={formData.bathrooms}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      placeholder="Ex: 2"
                      className="border-navy/30 bg-transparent focus:border-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-navy font-medium mb-2">Ano de Construção</label>
                    <Input
                      type="number"
                      name="yearBuilt"
                      value={formData.yearBuilt}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      placeholder="Ex: 2005"
                      className="border-navy/30 bg-transparent focus:border-navy"
                    />
                  </div>
                  <div>
                    <label className="block text-navy font-medium mb-2">Estado de Conservação</label>
                    <select
                      name="condition"
                      value={formData.condition}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className="w-full h-10 px-3 border border-navy/30 rounded-md bg-transparent focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20 disabled:opacity-50 font-sans"
                    >
                      <option value="">Selecione uma opção</option>
                      <option value="Novo">Novo</option>
                      <option value="Como Novo">Como Novo</option>
                      <option value="Bom">Bom</option>
                      <option value="Razoável">Razoável</option>
                      <option value="A Necessitar de Obras">A Necessitar de Obras</option>
                    </select>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="mb-8">
                  <label className="block text-navy font-medium mb-2">
                    Informações Adicionais
                  </label>
                  <Textarea
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleChange}
                    rows={4}
                    disabled={isSubmitting}
                    className="border-navy/30 bg-transparent focus:border-navy resize-none"
                    placeholder="Descreva características especiais, renovações recentes, garagem, varanda, vista, etc..."
                  />
                </div>

                <Button
                  type="submit"
                  variant="navy"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "A ENVIAR..." : "PEDIR AVALIAÇÃO GRATUITA"}
                </Button>
              </motion.form>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default AvaliarImovel;
