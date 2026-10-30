import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

import favaDoLarLogo from "../../assets/fava-do-lar-logo.svg";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);
  const location = useLocation();
  
  // Check if on a page with light background
  const isLightPage = ["/contacto", "/privacidade", "/termos", "/avaliar-imovel", "/trabalha-comigo"].includes(location.pathname) || location.pathname.startsWith("/imoveis/");

  const navLinks: { name: string; path: string; external?: boolean }[] = [
    { name: "Início", path: "/" },
    { name: "Sobre Mim", path: "/sobre" },
    { name: "Imóveis", path: "/imoveis" },
    { name: "Noticiário", path: "/noticiario" },
    { name: "Avaliar Imóvel", path: "/avaliar-imovel" },
    { name: "Trabalha Comigo", path: "/trabalha-comigo" },
    { name: "Contacto", path: "/contacto" },
  ];

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setHasScrolled(currentScrollY > 50);
      
      if (currentScrollY < 100) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down
        setIsVisible(false);
      } else {
        // Scrolling up
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Determine text color based on page and scroll state
  const textColor = isLightPage ? "text-navy" : "text-cream";
  const textColorMuted = isLightPage ? "text-navy/80" : "text-cream/90";
  const bgColor = isMenuOpen 
    ? "bg-white shadow-lg" 
    : isLightPage ? "bg-cream/95 md:backdrop-blur-sm shadow-sm" : hasScrolled ? "bg-navy/95 md:backdrop-blur-sm shadow-sm" : "bg-transparent";
  
  const mobileMenuTextColor = "text-navy";
  const mobileMenuTextMuted = "text-navy/80";

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bgColor} ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center mr-8 md:mr-12">
            <img 
              src={favaDoLarLogo} 
              alt="Fava do Lar" 
              className={`h-12 sm:h-14 w-auto ${isMenuOpen ? "" : isLightPage ? "" : "brightness-0 invert"}`} 
            />
          </Link>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden md:flex items-center justify-center flex-1">
            <div className="flex items-center gap-10">
              {navLinks.map((link) =>
                link.external ? (
                  <a
                    key={link.name}
                    href="https://remax.pt/pt/agente/patricia-fava/127041002"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${textColorMuted} hover:${textColor} font-medium tracking-wide transition-colors text-sm uppercase`}
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`font-medium tracking-wide transition-colors text-sm uppercase ${
                      isActive(link.path)
                        ? `${textColor} border-b-2 ${isLightPage ? "border-navy" : "border-cream"} pb-1`
                        : `${textColorMuted} hover:${textColor}`
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              )}
            </div>
          </nav>

          {/* Spacer for balance */}
          <div className="hidden md:block w-20" />

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden ${isMenuOpen ? "text-navy" : textColor} p-2`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-6 border-t border-navy/10">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) =>
                link.external ? (
                  <a
                    key={link.name}
                    href="https://remax.pt/pt/agente/patricia-fava/127041002"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${mobileMenuTextMuted} hover:${mobileMenuTextColor} font-medium tracking-wide transition-colors text-sm uppercase py-2`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`font-medium tracking-wide transition-colors text-sm uppercase py-2 ${
                      isActive(link.path) ? mobileMenuTextColor : `${mobileMenuTextMuted} hover:${mobileMenuTextColor}`
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                )
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
