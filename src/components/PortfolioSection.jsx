import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";

const portfolioImages = [
  { src: "/images/portfolio-1.png", alt: "Mercedes-Benz po detailingo LE DETAILS studijoje", span: "col-span-1 row-span-1" },
  { src: "/images/portfolio-2.png", alt: "Žibintų poliravimas — prieš ir po", span: "col-span-1 row-span-1" },
  { src: "/images/portfolio-3.png", alt: "Salono valymas — prieš ir po", span: "col-span-1 row-span-1" },
  { src: "/images/portfolio-4.jpg", alt: "BMW po detailingo", span: "col-span-1 row-span-1", position: "object-[50%_78%]" },
  { src: "/images/portfolio-5.jpg", alt: "BMW salono vaizdas", span: "col-span-1 row-span-1" },
  { src: "/images/portfolio-6.jpg", alt: "Dodge Charger priekis ir žibintai LE DETAILS studijoje", span: "col-span-1 row-span-1" },
  { src: "/images/portfolio-7.jpg", alt: "BMW priekis ir žibintai LE DETAILS studijoje", span: "col-span-1 row-span-1" },
  { src: "/images/portfolio-8.jpg", alt: "", span: "col-span-1 row-span-1" },
  { src: "/images/portfolio-9.jpg", alt: "Volvo priekis ir žibintai LE DETAILS studijoje", span: "col-span-1 row-span-1" },
];

export default function PortfolioSection() {
  const [selectedIdx, setSelectedIdx] = useState(null);

  const closeLightbox = () => setSelectedIdx(null);
  const goPrev = (e) => {
    e.stopPropagation();
    setSelectedIdx((i) => (i === null ? i : (i - 1 + portfolioImages.length) % portfolioImages.length));
  };
  const goNext = (e) => {
    e.stopPropagation();
    setSelectedIdx((i) => (i === null ? i : (i + 1) % portfolioImages.length));
  };

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") setSelectedIdx((i) => (i - 1 + portfolioImages.length) % portfolioImages.length);
      if (e.key === "ArrowRight") setSelectedIdx((i) => (i + 1) % portfolioImages.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIdx]);

  return (
    <section id="portfolio" className="py-16 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="micro-line w-16 mb-8" />
          <p className="text-xs font-body tracking-[0.4em] uppercase text-primary mb-4">
            Portfolio
          </p>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl lg:text-6xl uppercase tracking-tight text-foreground">
            Mūsų darbai
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 auto-rows-[160px] md:auto-rows-[280px]">
          {portfolioImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`${img.span} relative overflow-hidden rounded-sm group cursor-pointer`}
              onClick={() => setSelectedIdx(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full h-full object-cover ${img.position ?? ""} transition-transform duration-700 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors duration-300 flex items-center justify-center">
                <ZoomIn className="text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={28} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
              aria-label="Uždaryti"
            >
              <X size={28} />
            </button>

            <button
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 glass rounded-full flex items-center justify-center text-foreground hover:bg-primary/20 transition-colors z-10"
              onClick={goPrev}
              aria-label="Ankstesnė nuotrauka"
            >
              <ChevronLeft size={24} />
            </button>

            <motion.img
              key={selectedIdx}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, info) => {
                if (info.offset.x < -50) setSelectedIdx((i) => (i + 1) % portfolioImages.length);
                if (info.offset.x > 50) setSelectedIdx((i) => (i - 1 + portfolioImages.length) % portfolioImages.length);
              }}
              src={portfolioImages[selectedIdx].src}
              alt={portfolioImages[selectedIdx].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-sm cursor-grab active:cursor-grabbing"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 glass rounded-full flex items-center justify-center text-foreground hover:bg-primary/20 transition-colors z-10"
              onClick={goNext}
              aria-label="Kita nuotrauka"
            >
              <ChevronRight size={24} />
            </button>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-body tracking-wider uppercase text-muted-foreground">
              {selectedIdx + 1} / {portfolioImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
