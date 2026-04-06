import { motion } from "framer-motion";
import { ExternalLink, Play } from "lucide-react";
import YouTubeFacade from "@/components/YouTubeFacade";
import { useIsMobile } from "@/hooks/use-mobile";

interface VideoCardProps {
  videoId: string;
  title?: string | null;
  description?: string | null;
  youtubeUrl: string;
  index: number;
}

const VideoCard = ({ videoId, title, description, youtubeUrl, index }: VideoCardProps) => {
  const isEven = index % 2 === 0;
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="grid grid-cols-1 gap-6 items-center">
        <div className="max-w-xs mx-auto w-full rounded-xl overflow-hidden shadow-lg shadow-navy/10">
          <YouTubeFacade videoId={videoId} title={title || description || undefined} />
        </div>

        <div>
          <span className="inline-flex items-center gap-2 text-gold font-sans font-semibold text-xs uppercase tracking-widest mb-4">
            <Play size={12} fill="currentColor" />
            Episódio {index + 1}
          </span>

          {title && (
            <h2 className="font-sans text-2xl font-bold text-navy mb-4 leading-tight">
              {title}
            </h2>
          )}

          {description && (
            <div
              className="text-foreground/60 text-base leading-relaxed mb-6 prose prose-sm"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          )}

          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-navy text-cream px-6 py-3 rounded-full font-sans font-semibold text-sm shadow-md shadow-navy/20"
          >
            Ver no YouTube
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      className="group"
    >
      <div className={`grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 items-center ${isEven ? "" : "md:direction-rtl"}`}>
        <motion.div
          className={`md:col-span-2 ${isEven ? "md:order-1" : "md:order-2"}`}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <div className="max-w-xs mx-auto w-full rounded-xl overflow-hidden shadow-xl shadow-navy/10">
            <YouTubeFacade videoId={videoId} title={title || description || undefined} />
          </div>
        </motion.div>

        <div className={`md:col-span-3 ${isEven ? "md:order-2" : "md:order-1"}`}>
          <motion.div
            initial={{ opacity: 0, x: isEven ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <span className="inline-flex items-center gap-2 text-gold font-sans font-semibold text-xs uppercase tracking-widest mb-4">
              <Play size={12} fill="currentColor" />
              Episódio {index + 1}
            </span>

            {title && (
              <h2 className="font-sans text-2xl md:text-3xl lg:text-4xl font-bold text-navy mb-4 leading-tight">
                {title}
              </h2>
            )}

            {description && (
              <div
                className="text-foreground/60 text-base md:text-lg leading-relaxed mb-8 max-w-lg prose prose-sm"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}

            <motion.a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-navy text-cream px-7 py-3.5 rounded-full font-sans font-semibold text-sm hover:bg-navy-light transition-all duration-300 shadow-lg shadow-navy/20 hover:shadow-xl hover:shadow-navy/30 hover:-translate-y-0.5"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Ver no YouTube
              <ExternalLink size={16} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default VideoCard;
