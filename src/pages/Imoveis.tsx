import { formatPrice, formatArea } from "@/lib/format";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/PageTransition";
import { MapPin, Ruler, Bath, ExternalLink, Search, ArrowRight, Camera } from "lucide-react";
import { PROPERTY_TYPES } from "@/lib/propertyTypes";
import heroBg from "@/assets/patricia-noticiario-hero-mobile.png";

type Photo = { path: string; url: string };
interface Property {
  id: string; title: string; price: string | null; location: string | null; typology: string | null;
  area: string | null; bathrooms: string | null; property_type: string | null; photos: Photo[];
}

const norm = (s: string) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const Imoveis = () => {
  const [items, setItems] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState("");
  const [loc, setLoc] = useState("");
  const [q, setQ] = useState("");

  useEffect(() => {
    document.title = "Imóveis | Fava do Lar";
    supabase.from("properties").select("*").order("created_at", { ascending: false }).then(({ data }) => {
      setItems((data as unknown as Property[]) || []);
      setLoading(false);
    });
  }, []);

  const types = useMemo(() => PROPERTY_TYPES.filter((t) => items.some((i) => i.property_type === t)), [items]);
  const locations = useMemo(() => [...new Set(items.map((i) => i.location).filter(Boolean) as string[])].sort(), [items]);
  const shown = items.filter((i) =>
    (!type || i.property_type === type) &&
    (!loc || i.location === loc) &&
    (!q || norm([i.title, i.location, i.typology, i.property_type].join(" ")).includes(norm(q)))
  );

  const field = "h-12 w-full rounded-full border border-navy/15 bg-background px-5 text-sm text-navy focus:outline-none focus:border-primary";

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Header />

        <section className="relative h-[55vh] min-h-[380px] flex items-center justify-center text-center overflow-hidden">
          <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/40 to-navy/60" />
          <motion.div className="relative px-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="font-serif text-5xl md:text-7xl text-cream mb-3">Imóveis</h1>
            <p className="text-cream/90 uppercase tracking-[0.25em] text-sm md:text-base">Comprar no Algarve</p>
          </motion.div>
        </section>

        <main className="container mx-auto px-6 py-16 md:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 mb-6">
            <h2 className="font-serif text-3xl md:text-4xl text-primary lg:w-1/3">O que procura?</h2>
            <div className="relative flex-1">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Pesquisar por título, zona..." className={`${field} pr-12`} />
              <Search size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-navy/50" />
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-3 mb-12">
            <select value={type} onChange={(e) => setType(e.target.value)} className={field}>
              <option value="">Tipo de imóvel</option>
              {types.map((t) => <option key={t}>{t}</option>)}
            </select>
            <select value={loc} onChange={(e) => setLoc(e.target.value)} className={field}>
              <option value="">Localização</option>
              {locations.map((l) => <option key={l}>{l}</option>)}
            </select>
            <button onClick={() => { setType(""); setLoc(""); setQ(""); }} className="h-12 rounded-full bg-navy text-cream text-sm font-medium hover:bg-navy/90 transition-colors">
              Limpar filtros
            </button>
          </div>

          <p className="text-sm text-muted-foreground mb-6 uppercase tracking-wider">{shown.length} {shown.length === 1 ? "imóvel" : "imóveis"}</p>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[0, 1, 2].map((i) => <div key={i} className="aspect-[4/3] bg-muted animate-pulse" />)}
            </div>
          ) : shown.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">Não há imóveis que correspondam à pesquisa.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {shown.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}>
                  <Link to={`/imoveis/${p.id}`} className="group block">
                    <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                      {p.photos?.[0] && <img src={p.photos[0].url} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />}
                      {p.property_type && <span className="absolute top-4 left-4 bg-background/95 text-navy text-xs uppercase tracking-wider px-3 py-1.5">{p.property_type}</span>}
                      {p.photos?.length > 0 && <span className="absolute bottom-4 right-4 bg-navy/70 text-cream text-xs px-2 py-1 flex items-center gap-1"><Camera size={12} />{p.photos.length}</span>}
                    </div>
                    <div className="pt-5">
                      {p.location && <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-1 mb-2"><MapPin size={12} />{p.location}</p>}
                      <h3 className="font-serif text-2xl text-navy leading-snug mb-3 line-clamp-2 group-hover:text-primary transition-colors">{p.title}</h3>
                      <div className="flex gap-5 text-sm text-muted-foreground mb-4">
                        {p.typology && <span>{p.typology}</span>}
                        {p.area && <span className="flex items-center gap-1"><Ruler size={14} />{formatArea(p.area)}</span>}
                        {p.bathrooms && <span className="flex items-center gap-1"><Bath size={14} />{p.bathrooms}</span>}
                      </div>
                      <div className="flex items-center justify-between border-t border-navy/10 pt-4">
                        <span className="text-xl font-semibold text-navy">{formatPrice(p.price) || "Sob consulta"}</span>
                        <span className="text-sm text-primary flex items-center gap-1 group-hover:gap-2 transition-all">Ver imóvel <ArrowRight size={16} /></span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          <div className="text-center mt-20">
            <a href="https://remax.pt/pt/agente/patricia-fava/127041002" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-navy text-navy rounded-full px-8 py-3 text-sm uppercase tracking-wider hover:bg-navy hover:text-cream transition-colors">
              Ver mais imóveis na RE/MAX <ExternalLink size={14} />
            </a>
          </div>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default Imoveis;
