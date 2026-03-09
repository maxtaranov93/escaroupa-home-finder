import { useState } from "react";
import { Play } from "lucide-react";

interface YouTubeFacadeProps {
  videoId: string;
  title?: string;
}

const YouTubeFacade = ({ videoId, title }: YouTubeFacadeProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  if (isLoaded) {
    return (
      <div className="relative w-full aspect-[9/16] rounded-lg overflow-hidden bg-navy">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title || "YouTube Short"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    );
  }

  return (
    <button
      onClick={() => setIsLoaded(true)}
      className="relative w-full aspect-[9/16] rounded-lg overflow-hidden bg-navy group cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold"
      aria-label={`Reproduzir ${title || "vídeo"}`}
    >
      <img
        src={thumbnailUrl}
        alt={title || "YouTube Short"}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-navy/30 group-hover:bg-navy/20 transition-colors duration-300" />
      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-cream/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
          <Play className="text-navy ml-1" size={28} fill="currentColor" />
        </div>
      </div>
      {/* Title overlay */}
      {title && (
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-navy/80 to-transparent">
          <p className="text-cream text-sm font-medium line-clamp-2">{title}</p>
        </div>
      )}
    </button>
  );
};

export default YouTubeFacade;
