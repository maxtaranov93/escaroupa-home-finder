import { motion } from "framer-motion";
import { Newspaper } from "lucide-react";

interface NewsTickerProps {
  titles: string[];
}

const NewsTicker = ({ titles }: NewsTickerProps) => {
  if (titles.length === 0) return null;

  // Duplicate items enough to fill the screen and loop seamlessly
  const items = [...titles, ...titles, ...titles, ...titles];

  return (
    <div className="bg-navy-dark overflow-hidden py-3 border-b border-gold/20 w-full">
      <div className="flex items-center w-full">
        {/* Fixed label */}
        <div className="shrink-0 flex items-center gap-2 bg-gold text-navy px-4 py-1.5 font-sans font-bold text-xs uppercase tracking-widest z-10 mr-4">
          <Newspaper size={14} />
          <span>Noticiário</span>
        </div>
        {/* Scrolling ticker */}
        <motion.div
          className="flex items-center gap-8 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: titles.length * 6,
              ease: "linear",
            },
          }}
        >
          {items.map((title, i) => (
            <span key={i} className="flex items-center gap-4 text-cream/90 font-sans text-sm">
              <span>{title}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default NewsTicker;
