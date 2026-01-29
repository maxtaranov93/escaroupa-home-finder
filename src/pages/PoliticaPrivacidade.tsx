import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/PageTransition";

const PoliticaPrivacidade = () => {
  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        <main className="pt-32 pb-20">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto">
              <h1 className="font-serif text-4xl md:text-5xl text-navy font-bold mb-8">
                Política de Privacidade
              </h1>
              
              <div className="prose prose-lg max-w-none text-navy/80">
                <p className="text-lg mb-6">
                  Última atualização: Janeiro de 2025
                </p>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  1. Responsável pelo Tratamento
                </h2>
                <p>
                  Daniel Escaroupa, consultor imobiliário associado à RE/MAX Best Selection, 
                  com sede na Avenida Sá da Bandeira, 43-47, 3000-351 Coimbra, é o responsável 
                  pelo tratamento dos seus dados pessoais.
                </p>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  2. Dados Recolhidos
                </h2>
                <p>Podemos recolher os seguintes tipos de dados pessoais:</p>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>Nome completo</li>
                  <li>Endereço de email</li>
                  <li>Número de telefone</li>
                  <li>Mensagens enviadas através do formulário de contacto</li>
                </ul>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  3. Finalidade do Tratamento
                </h2>
                <p>Os seus dados pessoais são tratados para:</p>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>Responder às suas questões e pedidos de contacto</li>
                  <li>Prestar serviços de consultoria imobiliária</li>
                  <li>Enviar informações sobre imóveis que correspondam aos seus critérios</li>
                  <li>Cumprir obrigações legais aplicáveis</li>
                </ul>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  4. Partilha de Dados
                </h2>
                <p>
                  Os seus dados podem ser partilhados com a RE/MAX Portugal para fins de 
                  prestação de serviços imobiliários. Não vendemos nem partilhamos os seus 
                  dados com terceiros para fins de marketing.
                </p>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  5. Conservação dos Dados
                </h2>
                <p>
                  Os dados pessoais são conservados pelo período necessário para a finalidade 
                  para a qual foram recolhidos, ou conforme exigido por lei.
                </p>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  6. Os Seus Direitos
                </h2>
                <p>Tem o direito de:</p>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>Aceder aos seus dados pessoais</li>
                  <li>Retificar dados incorretos</li>
                  <li>Solicitar a eliminação dos seus dados</li>
                  <li>Opor-se ao tratamento dos seus dados</li>
                  <li>Solicitar a portabilidade dos seus dados</li>
                </ul>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  7. Contacto
                </h2>
                <p>
                  Para exercer os seus direitos ou esclarecer dúvidas sobre esta política, 
                  contacte-nos através do email: descaroupa@remax.pt
                </p>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default PoliticaPrivacidade;
