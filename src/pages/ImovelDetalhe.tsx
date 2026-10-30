import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Phone, ChevronLeft, ChevronRight, Ruler, Bath, Home, Building2 } from "lucide-react";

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
  const thumbs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!id) return;
    supabase.from("properties").select("*").eq("id", id).maybeSingle().then(({ data }) => {
      setP(data as unknown as Property | null);
      setLoading(false);
      if (data) document.title = `${(data as { title: string }).title} | Fava do Lar`;
    });
  }, [id]);

  const n = p?.photos?.length || 0;
  const go = (d: number) => setActive((a) => (a + d + n) % n);

  useEffect(() => {
    thumbs.current?.children[active]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [active]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  const stats = p ? [
    { icon: Building2, label: "Tipo", v: p.property_type },
    { icon: Home, label: "Tipologia", v: p.typology },
    { icon: Ruler, label: "Área", v: p.area },
    { icon: Bath, label: "Casas de banho", v: p.bathrooms },
  ].filter((s) => s.v) : [];

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24">
          {loading ? <p className="text-muted-foreground py-32 text-center">A carregar...</p> : !p ? (
            <p className="text-muted-foreground py-32 text-center">Imóvel não encontrado.</p>
          ) : (
            <>
              {n > 0 && (
                <section className="bg-muted/40">
                  <div className="relative container mx-auto px-0 md:px-6">
                    <div className="relative aspect-[4/3] md:aspect-[16/9] max-h-[78vh] w-full overflow-hidden bg-muted">
                      {p.photos.map((ph, i) => (
                        <img key={ph.path} src={ph.url} alt={`${p.title} ${i + 1}`} loading={i === 0 ? "eager" : "lazy"}
                          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`} />
                      ))}
                      {n > 1 && (
                        <>
                          <button onClick={() => go(-1)} aria-label="Anterior" className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-background/80 text-navy flex items-center justify-center hover:bg-background"><ChevronLeft /></button>
                          <button onClick={() => go(1)} aria-label="Seguinte" className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-background/80 text-navy flex items-center justify-center hover:bg-background"><ChevronRight /></button>
                          <span className="absolute bottom-4 right-4 bg-navy/75 text-cream text-xs px-3 py-1">{active + 1} / {n}</span>
                        </>
                      )}
                    </div>
                  </div>
                  {n > 1 && (
                    <div ref={thumbs} className="flex gap-2 overflow-x-auto py-2 px-2 md:justify-center">
                      {p.photos.map((ph, i) => (
                        <button key={ph.path} onClick={() => setActive(i)} className={`shrink-0 transition-opacity ${i === active ? "opacity-100 ring-2 ring-gold" : "opacity-60 hover:opacity-100"}`}>
                          <img src={ph.url} alt="" loading="lazy" className="w-28 h-20 md:w-36 md:h-24 object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </section>
              )}

              <div className="container mx-auto px-6 py-12 md:py-16 max-w-6xl">
                <Link to="/imoveis" className="inline-flex items-center gap-1 text-sm text-navy/70 hover:text-gold mb-8 uppercase tracking-wider"><ArrowLeft size={16} /> Todos os imóveis</Link>
                <div className="grid lg:grid-cols-3 gap-12">
                  <div className="lg:col-span-2">
                    {p.location && <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-1 mb-3"><MapPin size={13} />{p.location}</p>}
                    <h1 className="font-serif text-3xl md:text-5xl text-navy leading-tight mb-8">{p.title}</h1>
                    {stats.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 border-y border-navy/10 mb-10">
                        {stats.map(({ icon: I, label, v }) => (
                          <div key={label} className="py-5 pr-4">
                            <I size={20} className="text-gold mb-2" />
                            <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
                            <p className="text-navy font-medium">{v}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    {p.description && (
                      <>
                        <h2 className="font-serif text-2xl text-gold mb-4">Descrição</h2>
                        <p className="text-foreground/80 whitespace-pre-line leading-relaxed text-[15px]">{p.description}</p>
                      </>
                    )}
                  </div>
                  <aside className="lg:sticky lg:top-28 h-fit border border-navy/10 p-8">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Preço</p>
                    <p className="font-serif text-3xl text-navy mb-6">{p.price || "Sob consulta"}</p>
                    <p className="text-sm text-muted-foreground mb-6">Interessado neste imóvel? Fale com a Patrícia Fava para mais informações ou para agendar uma visita.</p>
                    <Button asChild variant="navy" className="w-full mb-3 h-12 rounded-full"><a href="tel:+351924070017"><Phone size={16} className="mr-2" />+351 924 070 017</a></Button>
                    <Button asChild variant="outline" className="w-full h-12 rounded-full"><Link to="/contacto">Pedir informações</Link></Button>
                  </aside>
                </div>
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
