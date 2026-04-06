import { useEffect, useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/PageTransition";
import NewsTicker from "@/components/noticiario/NewsTicker";
import VideoCard from "@/components/noticiario/VideoCard";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Newspaper } from "lucide-react";

import patriciaPortrait from "@/assets/patricia-portrait-3.png";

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

  useEffect(() => {
    const fetchVideos = async () => {
      const { data } = await supabase
        .from("videos")
        .select("*")
        .order("created_at", { ascending: false });
      if (data) setVideos(data);
      setLoading(false);
    };
    fetchVideos();
  }, []);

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
          <section className="bg-navy pt-32 pb-16 lg:pt-40 lg:pb-20 relative overflow-hidden">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-gold blur-3xl" />
              <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-gold blur-3xl" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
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
                  <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl text-cream font-bold mb-6">
                    Noticiário
                    <br />
                    <span className="text-gold">Fava do Lar</span>
                  </h1>
                  <p className="text-cream/80 text-lg leading-relaxed max-w-lg">
                    Acompanhe as últimas novidades, dicas e notícias do mercado
                    imobiliário com a Patrícia Fava.
                  </p>
                  {/* Stats */}
                  {videos.length > 0 && (
                    <motion.div
                      className="flex items-center gap-6 mt-8"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      <div className="text-center">
                        <p className="text-gold font-sans font-bold text-3xl">{videos.length}</p>
                        <p className="text-cream/50 text-xs font-sans uppercase tracking-wider mt-1">Episódios</p>
                      </div>
                      <div className="w-px h-10 bg-cream/20" />
                      <div className="text-center">
                        <p className="text-gold font-sans font-bold text-3xl">100%</p>
                        <p className="text-cream/50 text-xs font-sans uppercase tracking-wider mt-1">Gratuito</p>
                      </div>
                    </motion.div>
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="hidden lg:block"
                >
                  <img
                    src={patriciaPortrait}
                    alt="Patrícia Fava"
                    className="w-full max-w-sm mx-auto"
                    loading="eager"
                  />
                </motion.div>
              </div>
            </div>
          </section>

          {/* News Ticker */}
          <NewsTicker titles={tickerTitles} />

          {/* Videos */}
          <section className="bg-cream py-16 lg:py-24">
            <div className="container mx-auto px-6">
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
              ) : videos.length === 0 ? (
                <div className="text-center py-20">
                  <Newspaper className="text-muted-foreground mx-auto mb-4" size={48} />
                  <p className="text-muted-foreground text-lg">Ainda não há vídeos publicados.</p>
                  <p className="text-muted-foreground/70 mt-2">Volte em breve para novidades!</p>
                </div>
              ) : (
                <div className="space-y-20 lg:space-y-28">
                  {videos.map((video, index) => {
                    const videoId = extractVideoId(video.youtube_url);
                    if (!videoId) return null;
                    return (
                      <VideoCard
                        key={video.id}
                        videoId={videoId}
                        title={video.title}
                        description={video.description}
                        youtubeUrl={video.youtube_url}
                        index={index}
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
