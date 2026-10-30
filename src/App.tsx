import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Index from "./pages/Index";
import SobreMim from "./pages/SobreMim";
import Contacto from "./pages/Contacto";
import AvaliarImovel from "./pages/AvaliarImovel";
import TrabalhaComigo from "./pages/TrabalhaComigo";
import PoliticaPrivacidade from "./pages/PoliticaPrivacidade";
import TermosUtilizacao from "./pages/TermosUtilizacao";
import Noticiario from "./pages/Noticiario";
import Login from "./pages/Login";
import AdminNoticiario from "./pages/AdminNoticiario";
import AdminImoveis from "./pages/AdminImoveis";
import NotFound from "./pages/NotFound";
import Imoveis from "./pages/Imoveis";
import ImovelDetalhe from "./pages/ImovelDetalhe";
import FloatingActions from "./components/FloatingActions";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Index />} />
        <Route path="/sobre" element={<SobreMim />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/avaliar-imovel" element={<AvaliarImovel />} />
        <Route path="/trabalha-comigo" element={<TrabalhaComigo />} />
        <Route path="/noticiario" element={<Noticiario />} />
        <Route path="/imoveis" element={<Imoveis />} />
        <Route path="/imoveis/:id" element={<ImovelDetalhe />} />
        <Route path="/privacidade" element={<PoliticaPrivacidade />} />
        <Route path="/termos" element={<TermosUtilizacao />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin/noticiario" element={<AdminNoticiario />} />
        <Route path="/admin/imoveis" element={<AdminImoveis />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <AnimatedRoutes />
        <FloatingActions />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;