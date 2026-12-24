import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/projectData';

const CATEGORIES = ['All', ...Array.from(new Set(GALLERY_ITEMS.map((g) => g.category)))];

interface VisualGallerySectionProps {
  embedded?: boolean;
}

export function VisualGallerySection({ embedded = false }: VisualGallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === activeCategory);

  const currentIndex = lightboxItem
    ? visibleItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const navigateLightbox = (dir: 1 | -1) => {
    if (currentIndex === -1 || visibleItems.length === 0) return;
    const nextIdx = (currentIndex + dir + visibleItems.length) % visibleItems.length;
    setLightboxItem(visibleItems[nextIdx]);
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowRight') navigateLightbox(1);
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  });

  return (
    <section
      id="gallery"
      className={`relative overflow-hidden ${
        embedded
          ? 'bg-transparent py-6 sm:py-8'
          : 'border-t border-[#C5CDD5]/10 bg-[#080B10] py-24 sm:py-32 lg:py-36'
      }`}
    >
      {!embedded && <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-25" />}

      <div className={`relative z-10 mx-auto max-w-[1440px] ${embedded ? 'px-5 sm:px-8' : 'px-6 sm:px-10 lg:px-14'}`}>
        {/* Heading + Filter Strip */}
        <div className="mb-12 flex flex-col justify-between gap-8 border-b border-[#C5CDD5]/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#00C8FF] uppercase">
              <span className="h-[1px] w-8 bg-[#00C8FF]" />
              <span>05 // Visual Storytelling</span>
            </div>
            <h2 className="font-display text-[clamp(2.2rem,4.6vw,4.1rem)] font-semibold uppercase leading-[0.96] tracking-[-0.03em] text-[#F4F7FA]">
              Industrial Atmosphere.
              <span className="mt-1 block text-metallic">
                Illustrative Perspectives.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`cursor-pointer border px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-all ${
                  activeCategory === cat
                    ? 'border-[#00C8FF] bg-[#00C8FF] text-[#080B10]'
                    : 'border-[#C5CDD5]/15 bg-[#101720]/50 text-[#8995A3] hover:border-[#00C8FF]/50 hover:text-[#F4F7FA]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-8 font-mono text-[10px] tracking-[0.16em] text-[#8995A3] uppercase">
          Note: All gallery imagery represents illustrative industrial visuals — not actual photographs of the Kothari Petrochemical facility.
        </p>

        {/* Asymmetric Editorial Grid */}
        <div className="grid auto-rows-[250px] grid-cols-1 gap-4 md:grid-cols-12 md:auto-rows-[260px]">
          {visibleItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: (idx % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative cursor-pointer overflow-hidden border border-[#C5CDD5]/12 bg-[#101720] text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#00C8FF] ${
                activeCategory === 'All' ? item.spanClass : 'md:col-span-6 md:row-span-1'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-108"
              />
              {/* Dark hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080B10]/92 via-[#080B10]/25 to-[#080B10]/20 opacity-85 transition-opacity duration-500 group-hover:opacity-95" />

              {/* Top Tag */}
              <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                <span className="border border-[#C5CDD5]/20 bg-[#080B10]/70 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-[#C5CDD5]/90 uppercase backdrop-blur-md">
                  {item.tag}
                </span>
                <span className="flex h-8 w-8 items-center justify-center border border-[#C5CDD5]/20 bg-[#080B10]/70 text-[#F4F7FA] opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:border-[#00C8FF]">
                  <Maximize2 className="h-3.5 w-3.5 text-[#00C8FF]" />
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-5 transition-transform duration-500 group-hover:-translate-y-1">
                <div className="font-mono text-[9px] tracking-[0.2em] text-[#00C8FF] uppercase">
                  {item.category}
                </div>
                <div className="mt-1 font-display text-lg font-medium text-[#F4F7FA] sm:text-xl">
                  {item.title}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#06090D]/96 p-4 backdrop-blur-2xl sm:p-8"
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            {/* Top Bar */}
            <div
              className="mb-4 flex w-full max-w-6xl items-center justify-between border-b border-[#C5CDD5]/12 pb-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="font-mono text-[10px] tracking-[0.22em] text-[#00C8FF] uppercase">
                {lightboxItem.tag} · {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(visibleItems.length).padStart(2, '0')}
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#C5CDD5]/25 text-[#F4F7FA] transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
                aria-label="Close lightbox"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image Stage */}
            <div
              className="relative flex w-full max-w-6xl flex-1 items-center justify-center overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-h-[70vh] w-auto max-w-full border border-[#C5CDD5]/15 object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => navigateLightbox(-1)}
                    className="absolute left-3 flex h-11 w-11 cursor-pointer items-center justify-center border border-[#C5CDD5]/25 bg-[#080B10]/85 text-[#F4F7FA] backdrop-blur-md transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateLightbox(1)}
                    className="absolute right-3 flex h-11 w-11 cursor-pointer items-center justify-center border border-[#C5CDD5]/25 bg-[#080B10]/85 text-[#F4F7FA] backdrop-blur-md transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div
              className="mt-4 flex w-full max-w-6xl flex-col justify-between gap-2 border-t border-[#C5CDD5]/12 pt-4 sm:flex-row sm:items-end"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h3 className="font-display text-xl font-medium text-[#F4F7FA]">
                  {lightboxItem.title}
                </h3>
                <p className="mt-1 text-xs text-[#8995A3] sm:text-sm">
                  {lightboxItem.caption}
                </p>
              </div>
              <span className="shrink-0 font-mono text-[10px] tracking-[0.16em] text-[#8995A3]">
                ESC TO CLOSE
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
