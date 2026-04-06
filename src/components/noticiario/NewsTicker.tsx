import { Newspaper } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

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
  const isMobile = useIsMobile();

  if (titles.length === 0) return null;

  if (isMobile) {
    const mobileText = titles
      .map((item) => `${item.title} (Ep. ${item.index} · ${timeAgo(item.createdAt)})`)
      .join(" • ");

    return (
      <div className="bg-navy-dark overflow-hidden py-3 border-b border-gold/20 w-full">
        <div className="flex items-center w-full overflow-hidden">
          <div className="shrink-0 flex items-center gap-2 bg-gold text-navy px-3 py-1.5 font-sans font-bold text-xs uppercase tracking-widest">
            <Newspaper size={13} />
            <span>Noticiário</span>
          </div>
          <div className="overflow-hidden flex-1">
            <div className="flex items-center whitespace-nowrap ticker-mobile-scroll" style={{ animationDuration: `${Math.max(titles.length * 10, 18)}s` }}>
              <span className="pr-10 text-cream/90 text-sm font-sans">{mobileText}</span>
              <span className="pr-10 text-cream/90 text-sm font-sans">{mobileText}</span>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes ticker-mobile {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .ticker-mobile-scroll {
            width: max-content;
            animation: ticker-mobile linear infinite;
            will-change: transform;
          }
          @media (prefers-reduced-motion: reduce) {
            .ticker-mobile-scroll {
              animation: none;
            }
          }
        `}</style>
      </div>
    );
  }

  const repeated = [...titles, ...titles];
  const duration = titles.length * 8;

  return (
    <div className="bg-navy-dark overflow-hidden py-3 border-b border-gold/20 w-full">
      <div className="flex items-center w-full overflow-hidden">
        <div className="shrink-0 flex items-center gap-2 bg-gold text-navy px-4 py-1.5 font-sans font-bold text-xs uppercase tracking-widest z-10">
          <Newspaper size={14} />
          <span>Noticiário</span>
        </div>
        <div className="overflow-hidden flex-1">
          <div
            className="flex items-center gap-10 whitespace-nowrap ticker-scroll"
            style={{ animationDuration: `${duration}s` }}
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
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-scroll {
          animation: ticker linear infinite;
          will-change: transform;
        }
      `}</style>
    </div>
  );
};

export default NewsTicker;
