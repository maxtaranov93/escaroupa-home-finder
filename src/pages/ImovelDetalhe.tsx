import { formatPrice, formatArea } from "@/lib/format";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/PageTransition";
import { useContactForm } from "@/hooks/useContactForm";
import { ArrowLeft, MapPin, Phone, ChevronLeft, ChevronRight, Ruler, Bath, BedDouble, Building2, Facebook, MessageCircle, Link2 } from "lucide-react";
import { toast } from "sonner";

type Photo = { path: string; url: string };
interface Property {
  id: string; title: string; description: string | null; price: string | null; location: string | null;
  typology: string | null; area: string | null; bathrooms: string | null; property_type: string | null; photos: Photo[];
}

const pill = "w-full rounded-full border border-navy/30 bg-background px-5 h-12 text-sm text-navy placeholder:text-navy/50 focus:outline-none focus:border-primary";

const ImovelDetalhe = () => {
  const { id } = useParams();
  const [p, setP] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(0);
  const thumbs = useRef<HTMLDivElement>(null);
  const { formData, isSubmitting, handleChange, handleSubmit } = useContactForm();
  const track = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [agree, setAgree] = useState(false);

  useEffect(() => {
    if (!id) return;
    supabase.from("properties").select("*").eq("id", id).maybeSingle().then(({ data }) => {
      const d = data as unknown as Property | null;
      setP(d);
      setLoading(false);
      if (d) document.title = `${d.title} | Fava do Lar`;
    });
  }, [id]);

  useEffect(() => {
    if (p && !formData.message) handleChange({ target: { name: "message", value: `Olá, gostaria de saber mais sobre o imóvel "${p.title}".` } } as React.ChangeEvent<HTMLTextAreaElement>);
    if (p && !formData.type) handleChange({ target: { name: "type", value: "Interesse em imóvel" } } as React.ChangeEvent<HTMLInputElement>);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p]);

  const n = p?.photos?.length || 0;
  const go = (d: number) => setActive((a) => (a + d + n) % n);

  useEffect(() => {
    const el = thumbs.current?.children[active] as HTMLElement | undefined;
    if (el && thumbs.current) thumbs.current.scrollTo({ left: el.offsetLeft - thumbs.current.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  useEffect(() => {
    const calc = () => {
      const el = track.current?.children[active] as HTMLElement | undefined;
      const first = track.current?.children[0] as HTMLElement | undefined;
      if (el && first) setOffset(el.offsetLeft - first.offsetLeft);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, [active, n]);

  const url = typeof window !== "undefined" ? window.location.href : "";
  const icons = p ? [
    { icon: BedDouble, v: p.typology },
    { icon: Bath, v: p.bathrooms && `${p.bathrooms} WC` },
    { icon: Building2, v: p.property_type },
    { icon: Ruler, v: formatArea(p.area) },
  ].filter((s) => s.v) : [];
  const details = p ? [
    ["Natureza", p.property_type], ["Tipologia", p.typology], ["Área", formatArea(p.area)],
    ["Casas de banho", p.bathrooms], ["Localização", p.location], ["Preço", formatPrice(p.price)],
  ].filter(([, v]) => v) : [];

  const submit = (e: React.FormEvent) => {
    if (!agree) { e.preventDefault(); toast.error("Aceite a Política de Privacidade para enviar."); return; }
    handleSubmit(e);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-muted/40">
        <Header />
        <main className="pt-24">
          {loading ? <p className="text-muted-foreground py-32 text-center">A carregar...</p> : !p ? (
            <p className="text-muted-foreground py-32 text-center">Imóvel não encontrado.</p>
          ) : (
            <>
              {n > 0 && (
                <section>
                  {/* Carousel with peek of next photo */}
                  <div className="relative overflow-hidden">
                    <div ref={track} className="flex transition-transform duration-500 ease-out md:pl-[12%]"
                      style={{ transform: `translateX(-${offset}px)` }}>
                      {p.photos.map((ph, i) => (
                        <div key={ph.path} className="shrink-0 mr-[10px] w-screen md:w-[76vw] aspect-[4/3] md:aspect-auto md:h-[72vh] bg-muted cursor-pointer" onClick={() => setActive(i)}>
                          <img src={ph.url} alt={`${p.title} ${i + 1}`} loading={i < 2 ? "eager" : "lazy"} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                    {n > 1 && (
                      <>
                        <button onClick={() => go(-1)} aria-label="Anterior" className="absolute left-2 md:left-[13%] top-1/2 -translate-y-1/2 text-cream drop-shadow-lg p-2"><ChevronLeft size={44} strokeWidth={1} /></button>
                        <button onClick={() => go(1)} aria-label="Seguinte" className="absolute right-2 md:right-[13%] top-1/2 -translate-y-1/2 text-cream drop-shadow-lg p-2"><ChevronRight size={44} strokeWidth={1} /></button>
                      </>
                    )}
                  </div>
                  {n > 1 && (
                    <div ref={thumbs} className="flex gap-2.5 overflow-x-auto mt-2.5 scrollbar-none">
                      {p.photos.map((ph, i) => (
                        <button key={ph.path} onClick={() => setActive(i)} className={`shrink-0 transition-opacity ${i === active ? "opacity-100" : "opacity-50 hover:opacity-100"}`}>
                          <img src={ph.url} alt="" loading="lazy" className="w-40 h-28 md:w-56 md:h-36 object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* Title block */}
              <section className="container mx-auto px-6 pt-14 pb-10 text-center">
                <Link to="/imoveis" className="inline-flex items-center gap-1 text-xs text-navy/60 hover:text-primary mb-6 uppercase tracking-wider"><ArrowLeft size={14} /> Todos os imóveis</Link>
                <h1 className="text-2xl md:text-4xl uppercase tracking-wide text-navy font-light max-w-5xl mx-auto leading-tight">{p.title}</h1>
                {p.location && <p className="text-primary flex items-center justify-center gap-1 mt-4"><MapPin size={16} />{p.location}</p>}
                <div className="flex items-center justify-center gap-4 mt-4 text-navy">
                  <span>Venda</span>
                  <span className="text-lg">{formatPrice(p.price) || "Sob consulta"}</span>
                  <span className="bg-primary text-primary-foreground rounded-full px-5 py-1 text-sm font-medium">Disponível</span>
                </div>
                {icons.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-10 md:gap-14 mt-10">
                    {icons.map(({ icon: I, v }, i) => (
                      <div key={i} className="flex flex-col items-center gap-3">
                        <I size={40} strokeWidth={1} className="text-navy/70" />
                        <span className="text-sm font-semibold text-navy">{v}</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="container mx-auto px-6 pb-20 max-w-7xl grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  {p.description && (
                    <div className="bg-background border border-navy/10 p-6 md:p-8">
                      <h2 className="text-2xl font-semibold text-navy mb-5">Descrição do Imóvel</h2>
                      <p className="text-navy/80 whitespace-pre-line leading-relaxed">{p.description}</p>
                    </div>
                  )}
                  {details.length > 0 && (
                    <div className="bg-background border border-navy/10 p-6 md:p-8">
                      <h2 className="text-2xl font-semibold text-navy mb-5">Detalhes do Imóvel</h2>
                      <dl className="grid sm:grid-cols-2 gap-x-12">
                        {details.map(([k, v]) => (
                          <div key={k} className="flex justify-between py-4 border-b border-navy/10">
                            <dt className="text-navy/70">{k}</dt><dd className="font-semibold text-navy text-right">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}
                </div>

                <aside className="space-y-6 lg:sticky lg:top-28 h-fit">
                  <div className="bg-background border border-navy/10 p-6">
                    <div className="flex items-baseline justify-between border-b border-navy pb-3">
                      <h3 className="font-serif text-3xl text-primary">Preço</h3><span className="text-sm text-navy">Venda</span>
                    </div>
                    <div className="flex justify-between py-4 text-sm"><span className="text-navy/80">Preço do Imóvel</span><span className="font-semibold text-navy">{formatPrice(p.price) || "Sob consulta"}</span></div>
                    <a href="tel:+351924070017" className="flex items-center justify-center gap-2 h-12 rounded-full bg-navy text-cream text-sm hover:bg-navy/90"><Phone size={16} />+351 924 070 017</a>
                  </div>

                  <form onSubmit={submit} className="bg-background border border-navy/10 p-6 space-y-3">
                    <h3 className="font-serif text-3xl text-primary mb-4">Pedido de Contacto</h3>
                    <input name="firstName" value={formData.firstName} onChange={handleChange} required maxLength={100} placeholder="Nome*" className={pill} />
                    <input name="email" type="email" value={formData.email} onChange={handleChange} required maxLength={255} placeholder="Email*" className={pill} />
                    <input name="phone" value={formData.phone} onChange={handleChange} required maxLength={30} placeholder="Telefone*" className={pill} />
                    <textarea name="message" value={formData.message} onChange={handleChange} required maxLength={1000} rows={4} placeholder="Mensagem*" className={`${pill} h-auto py-3 rounded-3xl resize-none`} />
                    <label className="flex gap-2 text-xs text-navy/70 items-start">
                      <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5" />
                      <span>Declaro que li e aceito a <a href="https://remax.pt/pt/institucional/politicaprivacidade" target="_blank" rel="noopener noreferrer" className="text-primary underline">Política de Privacidade</a>.</span>
                    </label>
                    <button type="submit" disabled={isSubmitting} className="w-full h-12 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 disabled:opacity-60">
                      {isSubmitting ? "A enviar..." : "Enviar"}
                    </button>
                  </form>

                  <div className="px-2">
                    <p className="text-xs text-navy/60 mb-2">Partilhar</p>
                    <div className="flex gap-4 text-navy/50">
                      <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-navy"><Facebook /></a>
                      <a href={`https://wa.me/?text=${encodeURIComponent(`${p.title} ${url}`)}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-navy"><MessageCircle /></a>
                      <button onClick={() => { navigator.clipboard.writeText(url); toast.success("Link copiado!"); }} aria-label="Copiar link" className="hover:text-navy"><Link2 /></button>
                    </div>
                  </div>
                </aside>
              </section>
            </>
          )}
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default ImovelDetalhe;
