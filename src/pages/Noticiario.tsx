import { useEffect, useMemo, useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/PageTransition";
import NewsTicker from "@/components/noticiario/NewsTicker";
import VideoCard from "@/components/noticiario/VideoCard";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Newspaper, Calendar, Search } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import patriciaHero from "@/assets/patricia-noticiario-hero.png";
import patriciaHeroMobile from "@/assets/patricia-noticiario-hero-mobile.png";

interface Video {
  id: string;
  youtube_url: string;
  title: string | null;
  description: string | null;
  created_at: string;
}

function extractVideoId(url: string): string | null {
  const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (shortsMatch) return shortsMatch[1];
  const regularMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([a-zA-Z0-9_-]+)/);
  if (regularMatch) return regularMatch[1];
  if (/^[a-zA-Z0-9_-]{11}$/.test(url)) return url;
  return null;
}

const Noticiario = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const isMobile = useIsMobile();

  useEffect(() => {
    const fetchVideos = async () => {
      const { data } = await supabase
        .from("videos")
        .select("*")
        .order("sort_order", { ascending: true });
      if (data) setVideos(data);
      setLoading(false);
    };
    fetchVideos();
  }, []);

  const MONTH_NAMES = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
  ];

  const monthOptions = useMemo(() => {
    const map = new Map<string, number>();
    videos.forEach((v) => {
      const d = new Date(v.created_at);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      map.set(key, (map.get(key) || 0) + 1);
    });
    return Array.from(map.entries())
      .sort(([a], [b]) => (a < b ? 1 : -1))
      .map(([key, count]) => {
        const [y, m] = key.split("-");
        return { key, label: `${MONTH_NAMES[parseInt(m, 10) - 1]} ${y}`, count };
      });
  }, [videos]);

  const normalize = (s: string) =>
    s
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/<[^>]*>/g, " ")
      .toLowerCase();

  const filteredVideos = useMemo(() => {
    let result = videos;
    if (selectedMonth !== "all") {
      result = result.filter((v) => {
        const d = new Date(v.created_at);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        return key === selectedMonth;
      });
    }
    if (searchQuery.trim()) {
      const q = normalize(searchQuery).trim();
      result = result.filter(
        (v) =>
          (v.title && normalize(v.title).includes(q)) ||
          (v.description && normalize(v.description).includes(q))
      );
    }
    return result;
  }, [videos, selectedMonth, searchQuery]);

  const tickerTitles = videos
    .map((v, i) => ({
      title: v.title || v.description || "",
      index: videos.length - i,
      createdAt: v.created_at,
    }))
    .filter((t) => t.title);

  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        <main>
          {/* Hero */}
          <section className="relative overflow-hidden pt-24 lg:pt-0">
            {/* Full-width hero image */}
            <div className="absolute inset-0">
              {/* Desktop image (with Patrícia) */}
              <img
                src={patriciaHero}
                alt="Patrícia Fava - Algarve"
                className="w-full h-full object-cover hidden lg:block"
                loading="eager"
              />
              {/* Mobile/tablet image (landscape only) */}
              <img
                src={patriciaHeroMobile}
                alt="Algarve"
                className="w-full h-full object-cover lg:hidden"
                loading="eager"
              />
              {/* Dark overlay for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/60 to-navy/30 lg:bg-gradient-to-l lg:from-navy/90 lg:via-navy/70 lg:to-navy/30" />
            </div>

            <div className="container mx-auto px-6 relative z-10 py-20 lg:py-32">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Empty left side — person is on the left of the photo */}
                <div className="hidden lg:block" />

                {/* Text on the right */}
                {isMobile ? (
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                        <Newspaper className="text-gold" size={24} />
                      </div>
                      <span className="text-gold font-sans font-semibold uppercase tracking-wider text-sm" style={{ textShadow: "0 1px 10px rgba(0,0,0,0.35)" }}>
                        Noticiário
                      </span>
                    </div>
                    <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl text-cream font-bold mb-6 drop-shadow-lg">
                      Noticiário
                      <br />
                      <span className="text-gold">Fava do Lar</span>
                    </h1>
                    <p className="text-cream/90 text-lg leading-relaxed max-w-lg drop-shadow-md">
                      Acompanhe as últimas novidades, dicas e notícias do mercado
                      imobiliário com a Patrícia Fava.
                    </p>
                    {videos.length > 0 && (
                      <div className="flex items-center gap-6 mt-8">
                        <div className="text-center">
                          <p className="text-gold font-sans font-bold text-3xl drop-shadow-md">{videos.length}</p>
                          <p className="text-cream/70 text-xs font-sans uppercase tracking-wider mt-1">Episódios</p>
                        </div>
                        <div className="w-px h-10 bg-cream/30" />
                        <div className="text-center">
                          <p className="text-gold font-sans font-bold text-3xl drop-shadow-md">100%</p>
                          <p className="text-cream/70 text-xs font-sans uppercase tracking-wider mt-1">Gratuito</p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                  >
                    <motion.div
                      className="flex items-center gap-3 mb-6"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                        <Newspaper className="text-gold" size={24} />
                      </div>
                      <span className="text-gold font-sans font-semibold uppercase tracking-wider text-sm">
                        Noticiário
                      </span>
                    </motion.div>
                    <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl text-cream font-bold mb-6 drop-shadow-lg">
                      Noticiário
                      <br />
                      <span className="text-gold">Fava do Lar</span>
                    </h1>
                    <p className="text-cream/90 text-lg leading-relaxed max-w-lg drop-shadow-md">
                      Acompanhe as últimas novidades, dicas e notícias do mercado
                      imobiliário com a Patrícia Fava.
                    </p>
                    {videos.length > 0 && (
                      <motion.div
                        className="flex items-center gap-6 mt-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                      >
                        <div className="text-center">
                          <p className="text-gold font-sans font-bold text-3xl drop-shadow-md">{videos.length}</p>
                          <p className="text-cream/70 text-xs font-sans uppercase tracking-wider mt-1">Episódios</p>
                        </div>
                        <div className="w-px h-10 bg-cream/30" />
                        <div className="text-center">
                          <p className="text-gold font-sans font-bold text-3xl drop-shadow-md">100%</p>
                          <p className="text-cream/70 text-xs font-sans uppercase tracking-wider mt-1">Gratuito</p>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </div>
            </div>
          </section>

          {/* News Ticker */}
          <NewsTicker titles={tickerTitles} />

          {/* Videos */}
          <section className="bg-cream py-16 lg:py-24">
            <div className="container mx-auto px-6">
              {!loading && monthOptions.length > 0 && (
                <div className="mb-6">
                  <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
                    <div className="flex items-center gap-2 text-navy/70 mr-2">
                      <Calendar size={16} />
                      <span className="font-sans text-sm font-semibold uppercase tracking-wider">Arquivo</span>
                    </div>
                    <button
                      onClick={() => setSelectedMonth("all")}
                      className={`px-4 py-2 rounded-full text-sm font-sans font-semibold transition-all ${
                        selectedMonth === "all"
                          ? "bg-navy text-cream shadow-md"
                          : "bg-background text-navy/70 hover:text-navy border border-navy/15"
                      }`}
                    >
                      Todos ({videos.length})
                    </button>
                    {monthOptions.map((m) => (
                      <button
                        key={m.key}
                        onClick={() => setSelectedMonth(m.key)}
                        className={`px-4 py-2 rounded-full text-sm font-sans font-semibold transition-all ${
                          selectedMonth === m.key
                            ? "bg-navy text-cream shadow-md"
                            : "bg-background text-navy/70 hover:text-navy border border-navy/15"
                        }`}
                      >
                        {m.label} ({m.count})
                      </button>
                    ))}
                  </div>

                  <div className="relative max-w-md mx-auto">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/40" size={18} />
                    <input
                      type="text"
                      placeholder="Pesquisar tema..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-full bg-background border border-navy/15 text-navy placeholder:text-navy/40 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy/30 transition-all"
                    />
                  </div>
                </div>
              )}

              {loading ? (
                <div className="space-y-12">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
                      <div className="md:col-span-2 aspect-[9/16] max-w-xs mx-auto w-full rounded-xl bg-muted animate-pulse" />
                      <div className="md:col-span-3 space-y-4">
                        <div className="h-4 w-24 bg-muted rounded animate-pulse" />
                        <div className="h-10 w-3/4 bg-muted rounded animate-pulse" />
                        <div className="h-4 w-full bg-muted rounded animate-pulse" />
                        <div className="h-12 w-44 bg-muted rounded-full animate-pulse mt-4" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredVideos.length === 0 ? (
                <div className="text-center py-20">
                  <Newspaper className="text-muted-foreground mx-auto mb-4" size={48} />
                  <p className="text-muted-foreground text-lg">
                    {videos.length === 0
                      ? "Ainda não há vídeos publicados."
                      : searchQuery.trim()
                      ? "Nenhum vídeo corresponde à pesquisa."
                      : "Nenhum vídeo neste mês."}
                  </p>
                  <p className="text-muted-foreground/70 mt-2">
                    {searchQuery.trim() ? "Tente outro termo de pesquisa." : "Volte em breve para novidades!"}
                  </p>
                </div>
              ) : (
                <div className="space-y-20 lg:space-y-28">
                  {filteredVideos.map((video) => {
                    const videoId = extractVideoId(video.youtube_url);
                    if (!videoId) return null;
                    const originalIndex = videos.findIndex((v) => v.id === video.id);
                    return (
                      <VideoCard
                        key={video.id}
                        videoId={videoId}
                        title={video.title}
                        description={video.description}
                        youtubeUrl={video.youtube_url}
                        index={originalIndex}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
};

export default Noticiario;
