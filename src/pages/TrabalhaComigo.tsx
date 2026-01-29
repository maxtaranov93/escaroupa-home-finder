import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { useApplicationForm } from "@/hooks/useApplicationForm";
import PageTransition from "@/components/PageTransition";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";

const patriciaPortrait = new URL("../assets/patricia-portrait.png?w=400&format=webp&quality=80", import.meta.url).href;

const TrabalhaComigo = () => {
  const { formData, isSubmitting, handleChange, handleRadioChange, handleCheckboxChange, handleSubmit } = useApplicationForm();

  const realEstateOptions = [
    { value: "ativo", label: "Sim, sou consultor imobiliário ativo" },
    { value: "ex", label: "Já trabalhei no imobiliário" },
    { value: "comercial", label: "Não, mas tenho experiência comercial" },
    { value: "nunca", label: "Não, nunca trabalhei na área" },
  ];

  const experienceOptions = [
    { value: "3+", label: "Mais de 3 anos" },
    { value: "1-3", label: "Entre 1 e 3 anos" },
    { value: "<1", label: "Menos de 1 ano" },
    { value: "nunca", label: "Nunca trabalhei diretamente com vendas" },
  ];

  const situationOptions = [
    { value: "abaixo_potencial", label: "Trabalho muito e sinto que ganho abaixo do meu potencial" },
    { value: "falta_acompanhamento", label: "Falta-me acompanhamento e estratégia" },
    { value: "quero_crescer", label: "Estou confortável, mas quero crescer mais" },
    { value: "mudar_equipa", label: "Quero mudar de equipa" },
    { value: "nova_fase", label: "Estou a iniciar uma nova fase profissional" },
  ];

  const teamExpectationsOptions = [
    { value: "acompanhamento", label: "Acompanhamento real e método" },
    { value: "resultados", label: "Mais resultados e reconhecimento" },
    { value: "crescimento", label: "Crescimento rápido e exigente" },
    { value: "ambiente", label: "Ambiente de equipa forte" },
    { value: "leads", label: "Leads" },
    { value: "estabilidade", label: "Apenas estabilidade" },
  ];

  const commitmentOptions = [
    { value: "sim", label: "Sim, estou pronto para dar o próximo passo" },
    { value: "talvez", label: "Talvez, quero perceber melhor" },
    { value: "nao", label: "Não, procuro algo mais tranquilo" },
  ];

  const availabilityOptions = [
    { value: "imediatamente", label: "Imediatamente" },
    { value: "1_mes", label: "Dentro de 1 mês" },
    { value: "medio_prazo", label: "A médio prazo" },
    { value: "explorar", label: "Apenas a explorar possibilidades" },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        <main>
          <section className="bg-cream pt-32 pb-20 min-h-screen">
            <div className="container mx-auto px-6">
              <motion.div 
                className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 mb-12"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="shrink-0">
                  <img 
                    src={patriciaPortrait} 
                    alt="Patrícia Fava" 
                    className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover object-top border-4 border-gold shadow-lg"
                  />
                </div>
                <div className="text-center lg:text-left">
                  <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl text-navy font-bold mb-6">
                    Trabalha Comigo
                  </h1>
                  <p className="text-navy/70 text-lg max-w-3xl">
                    Procuro pessoas ambiciosas, com vontade de crescer e que queiram fazer parte de uma equipa de alto desempenho. Preenche o formulário abaixo e vamos conversar.
                  </p>
                </div>
              </motion.div>

              <motion.form 
                onSubmit={handleSubmit} 
                className="max-w-3xl mx-auto space-y-10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {/* Personal Info */}
                <div className="bg-white/50 rounded-xl p-6 md:p-8 space-y-6 shadow-sm">
                  <h2 className="font-sans text-xl md:text-2xl text-navy font-bold">
                    Dados Pessoais
                  </h2>
                  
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
                        className="border-navy/30 bg-white focus:border-navy"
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
                        className="border-navy/30 bg-white focus:border-navy"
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
                        className="border-navy/30 bg-white focus:border-navy"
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
                        className="border-navy/30 bg-white focus:border-navy"
                      />
                    </div>
                  </div>
                </div>

                {/* Question 1 */}
                <div className="bg-white/50 rounded-xl p-6 md:p-8 space-y-4 shadow-sm">
                  <h3 className="font-sans text-lg text-navy font-bold">
                    1. Atualmente, trabalhas na área imobiliária? <span className="text-red-500">*</span>
                  </h3>
                  <RadioGroup
                    value={formData.currentlyInRealEstate}
                    onValueChange={(value) => handleRadioChange("currentlyInRealEstate", value)}
                    className="space-y-3"
                    required
                  >
                    {realEstateOptions.map((option) => (
                      <div key={option.value} className="flex items-center space-x-3">
                        <RadioGroupItem 
                          value={option.value} 
                          id={`realEstate-${option.value}`}
                          disabled={isSubmitting}
                          className="border-navy/50 text-navy"
                        />
                        <Label 
                          htmlFor={`realEstate-${option.value}`}
                          className="text-navy/80 cursor-pointer"
                        >
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {/* Question 2 */}
                <div className="bg-white/50 rounded-xl p-6 md:p-8 space-y-4 shadow-sm">
                  <h3 className="font-sans text-lg text-navy font-bold">
                    2. Há quanto tempo trabalhas (ou trabalhaste) com vendas ou mediação imobiliária? <span className="text-red-500">*</span>
                  </h3>
                  <RadioGroup
                    value={formData.experienceYears}
                    onValueChange={(value) => handleRadioChange("experienceYears", value)}
                    className="space-y-3"
                    required
                  >
                    {experienceOptions.map((option) => (
                      <div key={option.value} className="flex items-center space-x-3">
                        <RadioGroupItem 
                          value={option.value} 
                          id={`experience-${option.value}`}
                          disabled={isSubmitting}
                          className="border-navy/50 text-navy"
                        />
                        <Label 
                          htmlFor={`experience-${option.value}`}
                          className="text-navy/80 cursor-pointer"
                        >
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {/* Question 3 */}
                <div className="bg-white/50 rounded-xl p-6 md:p-8 space-y-4 shadow-sm">
                  <h3 className="font-sans text-lg text-navy font-bold">
                    3. Como descreves a tua situação profissional atual? <span className="text-red-500">*</span>
                  </h3>
                  <RadioGroup
                    value={formData.currentSituation}
                    onValueChange={(value) => handleRadioChange("currentSituation", value)}
                    className="space-y-3"
                    required
                  >
                    {situationOptions.map((option) => (
                      <div key={option.value} className="flex items-center space-x-3">
                        <RadioGroupItem 
                          value={option.value} 
                          id={`situation-${option.value}`}
                          disabled={isSubmitting}
                          className="border-navy/50 text-navy"
                        />
                        <Label 
                          htmlFor={`situation-${option.value}`}
                          className="text-navy/80 cursor-pointer"
                        >
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {/* Question 4 - Multiple Choice */}
                <div className="bg-white/50 rounded-xl p-6 md:p-8 space-y-4 shadow-sm">
                  <h3 className="font-sans text-lg text-navy font-bold">
                    4. O que procuras numa equipa imobiliária? <span className="text-navy/60 font-normal text-sm">(podes selecionar várias)</span>
                  </h3>
                  <div className="space-y-3">
                    {teamExpectationsOptions.map((option) => (
                      <div key={option.value} className="flex items-center space-x-3">
                        <Checkbox
                          id={`expectations-${option.value}`}
                          checked={formData.teamExpectations.includes(option.value)}
                          onCheckedChange={(checked) => handleCheckboxChange(option.value, !!checked)}
                          disabled={isSubmitting}
                          className="border-navy/50 data-[state=checked]:bg-navy data-[state=checked]:border-navy"
                        />
                        <Label 
                          htmlFor={`expectations-${option.value}`}
                          className="text-navy/80 cursor-pointer"
                        >
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Question 5 */}
                <div className="bg-white/50 rounded-xl p-6 md:p-8 space-y-4 shadow-sm">
                  <h3 className="font-sans text-lg text-navy font-bold">
                    5. Estarias disponível para te comprometer a sério com um projeto exigente? <span className="text-red-500">*</span>
                  </h3>
                  <RadioGroup
                    value={formData.commitmentLevel}
                    onValueChange={(value) => handleRadioChange("commitmentLevel", value)}
                    className="space-y-3"
                    required
                  >
                    {commitmentOptions.map((option) => (
                      <div key={option.value} className="flex items-center space-x-3">
                        <RadioGroupItem 
                          value={option.value} 
                          id={`commitment-${option.value}`}
                          disabled={isSubmitting}
                          className="border-navy/50 text-navy"
                        />
                        <Label 
                          htmlFor={`commitment-${option.value}`}
                          className="text-navy/80 cursor-pointer"
                        >
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {/* Question 6 */}
                <div className="bg-white/50 rounded-xl p-6 md:p-8 space-y-4 shadow-sm">
                  <h3 className="font-sans text-lg text-navy font-bold">
                    6. Quando poderias iniciar uma nova etapa profissional, se fizer sentido para ambos? <span className="text-red-500">*</span>
                  </h3>
                  <RadioGroup
                    value={formData.startAvailability}
                    onValueChange={(value) => handleRadioChange("startAvailability", value)}
                    className="space-y-3"
                    required
                  >
                    {availabilityOptions.map((option) => (
                      <div key={option.value} className="flex items-center space-x-3">
                        <RadioGroupItem 
                          value={option.value} 
                          id={`availability-${option.value}`}
                          disabled={isSubmitting}
                          className="border-navy/50 text-navy"
                        />
                        <Label 
                          htmlFor={`availability-${option.value}`}
                          className="text-navy/80 cursor-pointer"
                        >
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {/* Additional Info */}
                <div className="bg-white/50 rounded-xl p-6 md:p-8 space-y-4 shadow-sm">
                  <h3 className="font-sans text-lg text-navy font-bold">
                    Informação adicional <span className="text-navy/60 font-normal text-sm">(opcional)</span>
                  </h3>
                  <Textarea
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleChange}
                    rows={4}
                    disabled={isSubmitting}
                    className="border-navy/30 bg-white focus:border-navy resize-none"
                    placeholder="Partilha algo mais que aches relevante sobre ti ou a tua motivação..."
                  />
                </div>

                <div className="text-center">
                  <Button 
                    type="submit" 
                    variant="navy" 
                    size="lg" 
                    className="w-full sm:w-auto px-12"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "A ENVIAR..." : "ENVIAR CANDIDATURA"}
                  </Button>
                </div>
              </motion.form>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default TrabalhaComigo;
