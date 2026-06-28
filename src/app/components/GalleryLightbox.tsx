import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryImage {
  id: number;
  title: string;
  tag: string;
  img: string;
}

interface GalleryLightboxProps {
  images: GalleryImage[];
  activeIdx: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function GalleryLightbox({ images, activeIdx, onClose, onNavigate }: GalleryLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeIdx === null) return;
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        const nextIdx = (activeIdx + 1) % images.length;
        onNavigate(nextIdx);
      } else if (e.key === "ArrowLeft") {
        const prevIdx = (activeIdx - 1 + images.length) % images.length;
        onNavigate(prevIdx);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIdx, images, onClose, onNavigate]);

  if (activeIdx === null) return null;

  const activeImage = images[activeIdx];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prevIdx = (activeIdx - 1 + images.length) % images.length;
    onNavigate(prevIdx);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIdx = (activeIdx + 1) % images.length;
    onNavigate(nextIdx);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/95 backdrop-blur-md select-none">
        {/* Full screen close click area */}
        <div className="absolute inset-0 cursor-zoom-out" onClick={onClose} />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors cursor-pointer"
        >
          <X size={24} />
        </button>

        {/* Previous Arrow */}
        <button
          onClick={handlePrev}
          className="absolute left-4 sm:left-8 z-20 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors cursor-pointer"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Image Container with Framer Motion transitions */}
        <div className="relative max-w-5xl max-h-[80vh] w-full px-4 flex flex-col items-center justify-center z-10 pointer-events-none">
          <motion.img
            key={activeImage.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            src={activeImage.img}
            alt={activeImage.title}
            className="max-h-[70vh] w-auto max-w-full object-contain rounded-2xl shadow-2xl border border-white/5 pointer-events-auto"
          />

          {/* Metadata Overlay at bottom of image */}
          <motion.div
            key={`meta-${activeImage.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.3 }}
            style={{ fontFamily: "'Poppins', sans-serif" }}
            className="text-center mt-6 text-white max-w-md pointer-events-auto"
          >
            <span className="inline-block bg-[#C8A96A] text-white text-[10px] font-semibold px-3 py-0.5 rounded-full uppercase tracking-wider mb-2">
              {activeImage.tag}
            </span>
            <h4 className="text-lg font-bold text-stone-100">{activeImage.title}</h4>
            <p className="text-[11px] text-stone-400 mt-1">
              Image {activeIdx + 1} of {images.length} • Use Arrow keys to navigate
            </p>
          </motion.div>
        </div>

        {/* Next Arrow */}
        <button
          onClick={handleNext}
          className="absolute right-4 sm:right-8 z-20 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors cursor-pointer"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </AnimatePresence>
  );
}
