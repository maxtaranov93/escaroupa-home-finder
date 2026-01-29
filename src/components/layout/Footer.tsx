import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, Phone, Mail, MapPin } from "lucide-react";

const logoWhite = new URL("../../assets/de-logo-white.png?w=128&format=webp&quality=72", import.meta.url).href;
const remaxLogo = new URL("../../assets/remax-logo.png?w=96&format=webp&quality=72", import.meta.url).href;

const Footer = () => {
  return (
    <footer className="bg-navy-dark border-t border-cream/10">
      <div className="container mx-auto px-6 py-16">
        <div className="rounded-2xl border border-cream/20 p-10">
          {/* Logo and RE/MAX */}
          <div className="flex flex-wrap items-center gap-8 mb-12">
            <img src={logoWhite} alt="Daniel Escaroupa" className="h-20 w-auto" />
            <img src={remaxLogo} alt="RE/MAX Best Selection" className="h-12 w-auto" />
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <h4 className="text-cream font-sans font-bold text-lg mb-4">Menu</h4>
              <nav className="flex flex-col gap-3">
                <Link to="/" className="text-cream/70 hover:text-cream transition-colors">
                  Início
                </Link>
                <Link to="/sobre" className="text-cream/70 hover:text-cream transition-colors">
                  Sobre mim
                </Link>
                <a 
                  href="https://remax.pt/pt/agente/daniel-escaroupa/124221001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/70 hover:text-cream transition-colors"
                >
                  Imóveis
                </a>
                <Link to="/avaliar-imovel" className="text-cream/70 hover:text-cream transition-colors">
                  Avaliar Imóvel
                </Link>
                <Link to="/trabalha-comigo" className="text-cream/70 hover:text-cream transition-colors">
                  Trabalha Comigo
                </Link>
                <Link to="/contacto" className="text-cream/70 hover:text-cream transition-colors">
                  Contacte-me
                </Link>
              </nav>
            </div>

            <div>
              <h4 className="text-cream font-sans font-bold text-lg mb-4">Contacto</h4>
              <div className="flex flex-col gap-3 text-cream/70">
                <div className="flex items-start gap-2">
                  <MapPin size={18} className="mt-0.5 shrink-0" />
                  <span>Avenida Sá da Bandeira, 43-47<br />3000-351, Coimbra</span>
                </div>
                <a href="mailto:descaroupa@remax.pt" className="flex items-center gap-2 hover:text-cream transition-colors">
                  <Mail size={18} />
                  descaroupa@remax.pt
                </a>
                <a href="tel:+351963536042" className="flex items-center gap-2 hover:text-cream transition-colors">
                  <Phone size={18} />
                  +351 963 536 042
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-cream font-sans font-bold text-lg mb-4">Links</h4>
              <nav className="flex flex-col gap-3">
                <Link to="/privacidade" className="text-cream/70 hover:text-cream transition-colors">
                  Política de Privacidade
                </Link>
                <Link to="/termos" className="text-cream/70 hover:text-cream transition-colors">
                  Termos de Utilização
                </Link>
              </nav>
            </div>

            <div>
              <h4 className="text-cream font-sans font-bold text-lg mb-4">Socials</h4>
              <div className="flex flex-col gap-3">
                <a 
                  href="https://www.instagram.com/escaroupa/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cream/70 hover:text-cream transition-colors flex items-center gap-2"
                >
                  <Instagram size={18} />
                  Instagram
                </a>
                <a 
                  href="https://www.facebook.com/danielescarouparemax/?locale=pt_PT" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cream/70 hover:text-cream transition-colors flex items-center gap-2"
                >
                  <Facebook size={18} />
                  Facebook
                </a>
                <a 
                  href="https://pt.linkedin.com/in/danielescaroupa" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cream/70 hover:text-cream transition-colors flex items-center gap-2"
                >
                  <Linkedin size={18} />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 pt-8 border-t border-cream/10 text-center">
            <p className="text-cream/50 text-sm">
              © 2025 by RaydenX. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
