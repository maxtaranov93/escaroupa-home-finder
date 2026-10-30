import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Phone } from "lucide-react";

type Photo = { path: string; url: string };
interface Property {
  id: string; title: string; description: string | null; price: string | null; location: string | null;
  typology: string | null; area: string | null; bathrooms: string | null; property_type: string | null; photos: Photo[];
}

const ImovelDetalhe = () => {
  const { id } = useParams();
  const [p, setP] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!id) return;
    supabase.from("properties").select("*").eq("id", id).maybeSingle().then(({ data }) => {
      setP(data as unknown as Property | null);
      setLoading(false);
      if (data) document.title = `${(data as { title: string }).title} | Fava do Lar`;
    });
  }, [id]);

  const details = p ? [
    ["Tipo", p.property_type], ["Tipologia", p.typology], ["Área", p.area], ["Casas de banho", p.bathrooms], ["Localização", p.location],
  ].filter(([, v]) => v) : [];

  return (
    <PageTransition>
      <div className="min-h-screen bg-cream">
        <Header />
        <main className="container mx-auto px-6 pt-36 pb-20 max-w-5xl">
          <Link to="/imoveis" className="inline-flex items-center gap-1 text-sm text-navy/70 hover:text-navy mb-6"><ArrowLeft size={16} /> Todos os imóveis</Link>
          {loading ? <p className="text-muted-foreground py-16 text-center">A carregar...</p> : !p ? (
            <p className="text-muted-foreground py-16 text-center">Imóvel não encontrado.</p>
          ) : (
            <>
              {p.photos?.length > 0 && (
                <div className="mb-8">
                  <img src={p.photos[active]?.url} alt={p.title} className="w-full aspect-[16/10] object-cover rounded-xl" />
                  {p.photos.length > 1 && (
                    <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                      {p.photos.map((ph, i) => (
                        <button key={ph.path} onClick={() => setActive(i)} className={`shrink-0 rounded-md overflow-hidden border-2 ${i === active ? "border-gold" : "border-transparent"}`}>
                          <img src={ph.url} alt="" loading="lazy" className="w-20 h-16 object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <h1 className="font-serif text-3xl md:text-4xl text-navy mb-2">{p.title}</h1>
                  {p.location && <p className="text-muted-foreground flex items-center gap-1 mb-6"><MapPin size={16} />{p.location}</p>}
                  {p.description && <p className="text-foreground/80 whitespace-pre-line leading-relaxed">{p.description}</p>}
                </div>
                <aside className="bg-background rounded-xl border border-border/20 p-6 shadow-sm h-fit">
                  <p className="text-2xl font-bold text-navy mb-4">{p.price || "Preço sob consulta"}</p>
                  <dl className="space-y-2 text-sm mb-6">
                    {details.map(([k, v]) => (
                      <div key={k} className="flex justify-between border-b border-border/20 pb-2"><dt className="text-muted-foreground">{k}</dt><dd className="font-medium text-navy">{v}</dd></div>
                    ))}
                  </dl>
                  <Button asChild variant="navy" className="w-full mb-2"><a href="tel:+351924070017"><Phone size={16} className="mr-2" />+351 924 070 017</a></Button>
                  <Button asChild variant="outline" className="w-full"><Link to="/contacto">Pedir informações</Link></Button>
                </aside>
              </div>
            </>
          )}
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default ImovelDetalhe;
