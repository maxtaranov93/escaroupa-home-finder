import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Paulo Mendes",
    rating: 5,
    time: "há 1 semana",
    text: "A melhor experiência que tive com mediação imobiliária. Transparência e dedicação do início ao fim.",
  },
  {
    name: "Miguel Santos",
    rating: 5,
    time: "há 2 semanas",
    text: "Processo rápido e sem complicações. A Patrícia é muito atenciosa e está sempre disponível para esclarecer dúvidas.",
  },
  {
    name: "Ricardo Fernandes",
    rating: 5,
    time: "há 1 mês",
    text: "Excelente profissional! A Patrícia acompanhou todo o processo de venda do meu apartamento com muita dedicação e profissionalismo. Recomendo vivamente!",
  },
  {
    name: "João Pedro Silva",
    rating: 5,
    time: "há 1 mês",
    text: "Profissionalismo e simpatia. A Patrícia ajudou-nos a encontrar a casa perfeita em Portimão. Recomendo!",
  },
  {
    name: "Rui Costa",
    rating: 5,
    time: "há 2 meses",
    text: "Serviço 5 estrelas! Muito profissional e sempre disponível. Obrigado por tudo!",
  },
  {
    name: "Ana Sofia Costa",
    rating: 5,
    time: "há 3 meses",
    text: "A equipa Fava do Lar foi excepcional. Desde o primeiro contacto até à escritura, tudo foi tratado com a maior eficiência. Muito obrigada!",
  },
  {
    name: "Marta Rodrigues",
    rating: 5,
    time: "há 3 meses",
    text: "Excelente acompanhamento durante todo o processo de compra. A equipa Fava do Lar é muito competente.",
  },
  {
    name: "Carla Oliveira",
    rating: 5,
    time: "há 4 meses",
    text: "Vendemos a nossa moradia em tempo recorde! A estratégia de marketing foi impecável. Muito satisfeitos com o serviço.",
  },
  {
    name: "Sofia Almeida",
    rating: 5,
    time: "há 5 meses",
    text: "A Patrícia superou as nossas expectativas. Conseguiu vender o nosso imóvel acima do valor esperado!",
  },
];

const GoogleReviews = () => {
  const displayedReviews = reviews.slice(0, 9);

  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-sans text-3xl md:text-4xl lg:text-5xl text-navy font-bold mb-4">
            O Que Dizem os Clientes
          </h2>
          <div className="flex items-center justify-center gap-4 mb-2">
            <img
              src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
              alt="Google"
              className="h-6"
            />
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
              <span className="text-navy font-semibold ml-2">5/5</span>
            </div>
          </div>
          <p className="text-navy/60">Críticas no Google</p>
        </motion.div>

        <div className="flex justify-center mb-10">
          <a
            href="https://www.google.com/search?sca_esv=a5908d9afcf34126&sxsrf=ANbL-n5ZTp_jGd-HOug0aCKvaP6KWKqD8Q:1769713149070&uds=ALYpb_ncDc7jTlmw6Mmq7NjuX5c-8BaZVFh6OG9x4Q_sXn_HIUmdDAMRKjyP86D7URWCJv5znxy7BPcM9SfNCmLfF0Gz3QtxfQzSm7dbxhkRxXTKCtQAFI79K2SSCUgkbYJXkicRm6nvY7P-E67Sn08qZif76uzToref75NSF_WluBqpNT_T4P8WDdG97qvTT57rPN0vOS89&q=FAVA+DO+LAR+-+REMAX+VANGUARD+Portim%C3%A3o+Cr%C3%ADticas&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOaBN-OrfwCEMPvkMyLtQSPfSbCPfG_yknKYKKW2doAGCdQTRTKhkKzGkiXOJtASwVKPUYaRost0stNIBHJ15wlaaqb3hrkr4zhHilpP23KMiUcCaEE9KA3D8DudwTpWHHTBejkc%3D&hl=pt-PT&sa=X&ved=2ahUKEwja-Oqct7GSAxX1NvsDHfxCOe8Q_4MLegQISxAO&biw=1920&bih=911&dpr=1&aic=0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white rounded-full text-sm font-medium hover:bg-navy/90 transition-colors"
          >
            Ver todas as críticas no Google
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {displayedReviews.map((review, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm border border-navy/10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center text-navy font-semibold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-navy">{review.name}</p>
                    <p className="text-xs text-navy/50">{review.time}</p>
                  </div>
                </div>
                <img
                  src="https://www.google.com/favicon.ico"
                  alt="Google"
                  className="w-5 h-5"
                />
              </div>
              <div className="flex gap-0.5 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-navy/70 text-sm leading-relaxed">{review.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;
