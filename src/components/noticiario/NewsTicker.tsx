import { motion } from "framer-motion";
import { Newspaper } from "lucide-react";

interface NewsTickerProps {
  titles: { title: string; index: number; createdAt: string }[];
}

function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return "agora";
  if (minutes < 60) return `há ${minutes}min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `há ${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `há ${days}d`;
  const months = Math.floor(days / 30);
  return `há ${months} mês${months > 1 ? "es" : ""}`;
}

const NewsTicker = ({ titles }: NewsTickerProps) => {
  if (titles.length === 0) return null;

  // Repeat enough to guarantee seamless loop across full viewport
  const repeated = [...titles, ...titles, ...titles, ...titles, ...titles, ...titles];

  return (
    <div className="bg-navy-dark overflow-hidden py-3 border-b border-gold/20 w-full">
      <div className="flex items-center w-full overflow-hidden">
        {/* Fixed label */}
        <div className="shrink-0 flex items-center gap-2 bg-gold text-navy px-4 py-1.5 font-sans font-bold text-xs uppercase tracking-widest z-10">
          <Newspaper size={14} />
          <span>Noticiário</span>
        </div>
        {/* Scrolling ticker - full width */}
        <div className="overflow-hidden flex-1">
          <motion.div
            className="flex items-center gap-10 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: titles.length * 8,
                ease: "linear",
              },
            }}
          >
            {repeated.map((item, i) => (
              <span key={i} className="flex items-center gap-3 text-cream/90 font-sans text-sm">
                <span className="font-semibold">{item.title}</span>
                <span className="text-cream/40 text-xs">
                  (Episódio {item.index} · {timeAgo(item.createdAt)})
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default NewsTicker;
