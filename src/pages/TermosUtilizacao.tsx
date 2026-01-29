import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/PageTransition";

const TermosUtilizacao = () => {
  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        <main className="pt-32 pb-20">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto">
              <h1 className="font-serif text-4xl md:text-5xl text-navy font-bold mb-8">
                Termos de Utilização
              </h1>
              
              <div className="prose prose-lg max-w-none text-navy/80">
                <p className="text-lg mb-6">
                  Última atualização: Janeiro de 2025
                </p>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  1. Aceitação dos Termos
                </h2>
                <p>
                  Ao aceder e utilizar este website, aceita estar vinculado a estes Termos 
                  de Utilização. Se não concordar com alguma parte destes termos, não deverá 
                  utilizar este website.
                </p>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  2. Descrição do Serviço
                </h2>
                <p>
                  Este website é operado por Daniel Escaroupa, consultor imobiliário associado 
                  à RE/MAX Best Selection, e destina-se a fornecer informações sobre serviços 
                  de consultoria imobiliária na região de Coimbra.
                </p>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  3. Propriedade Intelectual
                </h2>
                <p>
                  Todo o conteúdo presente neste website, incluindo textos, imagens, logótipos 
                  e design, está protegido por direitos de autor e propriedade intelectual. 
                  É proibida a reprodução, distribuição ou modificação sem autorização prévia.
                </p>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  4. Limitação de Responsabilidade
                </h2>
                <p>
                  As informações apresentadas neste website são fornecidas apenas para fins 
                  informativos. Embora nos esforcemos por manter as informações atualizadas 
                  e precisas, não garantimos a exatidão, integridade ou adequação das mesmas.
                </p>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  5. Links Externos
                </h2>
                <p>
                  Este website pode conter links para sites externos. Não nos responsabilizamos 
                  pelo conteúdo ou práticas de privacidade desses sites externos.
                </p>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  6. Uso Aceitável
                </h2>
                <p>Ao utilizar este website, compromete-se a:</p>
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>Não utilizar o website para fins ilegais ou não autorizados</li>
                  <li>Não tentar aceder a áreas restritas do website</li>
                  <li>Não transmitir vírus ou código malicioso</li>
                  <li>Fornecer informações verdadeiras nos formulários de contacto</li>
                </ul>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  7. Alterações aos Termos
                </h2>
                <p>
                  Reservamo-nos o direito de modificar estes Termos de Utilização a qualquer 
                  momento. As alterações entram em vigor imediatamente após a sua publicação 
                  no website.
                </p>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  8. Lei Aplicável
                </h2>
                <p>
                  Estes Termos de Utilização são regidos pela lei portuguesa. Qualquer litígio 
                  será submetido aos tribunais competentes de Coimbra.
                </p>

                <h2 className="font-serif text-2xl text-navy font-semibold mt-8 mb-4">
                  9. Contacto
                </h2>
                <p>
                  Para questões sobre estes Termos de Utilização, contacte-nos através do 
                  email: descaroupa@remax.pt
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

export default TermosUtilizacao;
