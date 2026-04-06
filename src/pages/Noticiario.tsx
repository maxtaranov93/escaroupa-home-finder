import { useEffect, useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/PageTransition";
import YouTubeFacade from "@/components/YouTubeFacade";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Newspaper, ExternalLink } from "lucide-react";

import patriciaPortrait from "@/assets/patricia-portrait-3.png";

interface Video {
  id: string;
  youtube_url: string;
  title: string | null;
  description: string | null;
  created_at: string;
}

function extractVideoId(url: string): string | null {
  // Handle shorts URLs
  const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (shortsMatch) return shortsMatch[1];
  // Handle regular URLs
  const regularMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([a-zA-Z0-9_-]+)/);
  if (regularMatch) return regularMatch[1];
  // Handle plain video ID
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

  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        <main>
          {/* Hero */}
          <section className="bg-navy pt-32 pb-16 lg:pt-40 lg:pb-20">
            <div className="container mx-auto px-6">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                      <Newspaper className="text-gold" size={24} />
                    </div>
                    <span className="text-gold font-sans font-semibold uppercase tracking-wider text-sm">Noticiário</span>
                  </div>
                  <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl text-cream font-bold mb-6">
                    Noticiário<br />
                    <span className="text-gold">Fava do Lar</span>
                  </h1>
                  <p className="text-cream/80 text-lg leading-relaxed max-w-lg">
                    Acompanhe as últimas novidades, dicas e notícias do mercado imobiliário com a Patrícia Fava.
                  </p>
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

          {/* Videos Grid */}
          <section className="bg-cream py-16 lg:py-24">
            <div className="container mx-auto px-6">
              {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="aspect-[9/16] rounded-lg bg-muted animate-pulse" />
                  ))}
                </div>
              ) : videos.length === 0 ? (
                <div className="text-center py-20">
                  <Newspaper className="text-muted-foreground mx-auto mb-4" size={48} />
                  <p className="text-muted-foreground text-lg">Ainda não há vídeos publicados.</p>
                  <p className="text-muted-foreground/70 mt-2">Volte em breve para novidades!</p>
                </div>
              ) : (
                <div className="space-y-8">
                  {videos.map((video, index) => {
                    const videoId = extractVideoId(video.youtube_url);
                    if (!videoId) return null;
                    return (
                      <motion.div
                        key={video.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center"
                      >
                        {/* Video */}
                        <div className="order-1 md:order-1 max-w-sm mx-auto w-full">
                          <YouTubeFacade
                            videoId={videoId}
                            title={video.title || video.description || undefined}
                          />
                        </div>
                        {/* Text content */}
                        <div className="order-2 md:order-2">
                          {(video.title || video.description) && (
                            <h2 className="font-sans text-2xl md:text-3xl lg:text-4xl font-bold text-navy mb-4">
                              {video.title || video.description}
                            </h2>
                          )}
                          {video.description && video.title && (
                            <p className="text-foreground/70 text-base leading-relaxed mb-6">
                              {video.description}
                            </p>
                          )}
                          <a
                            href={video.youtube_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-navy text-cream px-6 py-3 rounded-lg font-semibold hover:bg-navy/90 transition-colors"
                          >
                            Ver no YouTube
                            <ExternalLink size={18} />
                          </a>
                        </div>
                          <YouTubeFacade
                            videoId={videoId}
                            title={video.title || video.description || undefined}
                          />
                        </div>
                      </motion.div>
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
