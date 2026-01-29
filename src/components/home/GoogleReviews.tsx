import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Joao Afonso",
    rating: 5,
    time: "há um mês",
    text: "Profissionalismo e cordialidade. O Daniel destaca-se não só pela eficácia e rigor do seu trabalho, mas sobretudo pela forma cordial e atenciosa com que lida com os clientes. Grato pelo seu labor e cuidado.",
  },
  {
    name: "Inês Santos",
    rating: 5,
    time: "há um mês",
    text: "O Daniel Escaroupa e a equipa MaxFinanxe foram exemplares durante todo este processo que, apesar de complexo, se tornou mais fácil graças à sua experiência e dedicação.",
  },
  {
    name: "Bruno Lemos de Oliveira",
    rating: 5,
    time: "há 9 meses",
    text: "Quero deixar registrado o meu sincero agradecimento pelo excelente atendimento e profissionalismo do Daniel. Desde o primeiro contato até a assinatura.",
  },
  {
    name: "Joao Silva",
    rating: 5,
    time: "há 4 meses",
    text: "Ficamos muito satisfeitos com o trabalho do Daniel. Profissionalismo e acompanhamento de excelência em todo o processo!",
  },
  {
    name: "Paulo Braga",
    rating: 5,
    time: "há um mês",
    text: "Diligente e eficiente! Acompanhou todas as etapas do processo com as informações necessárias para conclusão com sucesso.",
  },
  {
    name: "Lyon Work",
    rating: 5,
    time: "há 2 meses",
    text: "Mais uma venda um excelente trabalho e um profissionalismo dedicado. Obrigado Daniel",
  },
  {
    name: "Celia Marques",
    rating: 5,
    time: "há 10 meses",
    text: "Mais uma propriedade vendida pelo Daniel Escaroupa! Como sempre, o trabalho do Daniel é feito com muita dedicação e cortesia.",
  },
  {
    name: "Gonçalo Simões",
    rating: 5,
    time: "há 4 meses",
    text: "Ótimo trabalho. Venda rápida sem percalços!",
  },
  {
    name: "Jorge Santos",
    rating: 5,
    time: "há 7 meses",
    text: "Rápido, eficiente e profissional! Estamos muito satisfeitos com o serviço prestado pelo Daniel.",
  },
  {
    name: "Rui Sousa",
    rating: 5,
    time: "há um mês",
    text: "Excelente trabalho, recomendo",
  },
  {
    name: "Cristina Iodice",
    rating: 5,
    time: "há 2 meses",
    text: "Excelente estratega de venda.",
  },
  {
    name: "Patrícia Fava",
    rating: 5,
    time: "há 9 meses",
    text: "O melhor consultor imobiliário da região centro-norte!!!🤩🤩🤩",
  },
];

const GoogleReviews = () => {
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
          <p className="text-navy/60">20 críticas</p>
          <a
            href="https://www.google.com/search?q=Daniel+Escaroupa+-+Remax+Best+Selection+Coimbra+Cr%C3%ADticas"
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy/80 hover:text-navy underline text-sm mt-2 inline-block"
          >
            Ver todas as críticas no Google
          </a>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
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
