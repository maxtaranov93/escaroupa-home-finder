import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/PageTransition";
import { MapPin, Ruler, Bath, ExternalLink } from "lucide-react";
import { PROPERTY_TYPES } from "@/lib/propertyTypes";

type Photo = { path: string; url: string };
interface Property {
  id: string; title: string; price: string | null; location: string | null; typology: string | null;
  area: string | null; bathrooms: string | null; property_type: string | null; photos: Photo[];
}

const Imoveis = () => {
  const [items, setItems] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState("Todos");

  useEffect(() => {
    document.title = "Imóveis | Fava do Lar";
    supabase.from("properties").select("*").order("created_at", { ascending: false }).then(({ data }) => {
      setItems((data as unknown as Property[]) || []);
      setLoading(false);
    });
  }, []);

  const types = useMemo(() => PROPERTY_TYPES.filter((t) => items.some((i) => i.property_type === t)), [items]);
  const shown = type === "Todos" ? items : items.filter((i) => i.property_type === type);

  return (
    <PageTransition>
      <div className="min-h-screen bg-cream">
        <Header />
        <main className="container mx-auto px-6 pt-36 pb-20">
          <h1 className="font-serif text-4xl md:text-5xl text-navy text-center mb-4">Imóveis</h1>
          <p className="text-center text-muted-foreground mb-8">Conheça os imóveis disponíveis com a Fava do Lar.</p>

          {types.length > 1 && (
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {["Todos", ...types].map((t) => (
                <button key={t} onClick={() => setType(t)}
                  className={`px-4 py-2 rounded-full text-sm border transition-colors ${type === t ? "bg-navy text-cream border-navy" : "border-navy/20 text-navy hover:bg-navy/5"}`}>
                  {t}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <p className="text-center text-muted-foreground py-16">A carregar...</p>
          ) : shown.length === 0 ? (
            <p className="text-center text-muted-foreground py-16">De momento não há imóveis publicados.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {shown.map((p) => (
                <Link key={p.id} to={`/imoveis/${p.id}`} className="group bg-background rounded-xl overflow-hidden border border-border/20 shadow-sm hover:shadow-lg transition-shadow">
                  <div className="aspect-[4/3] bg-muted overflow-hidden">
                    {p.photos?.[0] && <img src={p.photos[0].url} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />}
                  </div>
                  <div className="p-5">
                    {(p.property_type || p.typology) && (
                      <p className="text-xs uppercase tracking-wider text-gold font-semibold mb-1">{[p.property_type, p.typology].filter(Boolean).join(" · ")}</p>
                    )}
                    <h2 className="font-serif text-xl text-navy mb-2 line-clamp-2">{p.title}</h2>
                    {p.location && <p className="text-sm text-muted-foreground flex items-center gap-1"><MapPin size={14} />{p.location}</p>}
                    <div className="flex items-center justify-between mt-4">
                      <span className="font-bold text-navy">{p.price || "Preço sob consulta"}</span>
                      <span className="flex gap-3 text-xs text-muted-foreground">
                        {p.area && <span className="flex items-center gap-1"><Ruler size={13} />{p.area}</span>}
                        {p.bathrooms && <span className="flex items-center gap-1"><Bath size={13} />{p.bathrooms}</span>}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <a href="https://remax.pt/pt/agente/patricia-fava/127041002" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-navy underline underline-offset-4 hover:text-gold">
              Ver todos os imóveis na RE/MAX <ExternalLink size={14} />
            </a>
          </div>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default Imoveis;
