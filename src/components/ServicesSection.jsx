import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ChevronRight as SwipeArrow } from "lucide-react";
import ServiceCard from "./ServiceCard";

const services = [
  {
    tag: "Kėbulas",
    title: "Keramikos dengimas",
    description: "Nano-keramikos danga, sukurianti hidrofobinį apsauginį sluoksnį iki 2 metų trukmei. Apsaugo nuo UV, purvo ir cheminių medžiagų.",
    image: "https://media.base44.com/images/public/6a2e7525f0eb59e81e81c277/49a3e3689_generated_d0e1539a.png",
    duration: "4-8 val.",
    durability: "1-2 metai",
  },
  {
    tag: "Kėbulas",
    title: "Kėbulo poliravimas",
    description: "Profesionali dažų korekcija, pašalinanti swirl žymes, smulkius įbrėžimus, oksidaciją ir holograms.",
    image: "https://media.base44.com/images/public/6a2e7525f0eb59e81e81c277/2052ecf7c_generated_2ac7a563.png",
    duration: "6-12 val.",
    durability: "",
  },
  {
    tag: "Interjeras",
    title: "Cheminis salono valymas",
    description: "Gilus cheminis salono valymas pašalinant įsisenėjusias dėmes, kvapus ir alergenus iš visų paviršių.",
    image: "https://media.base44.com/images/public/6a2e7525f0eb59e81e81c277/4504cbbeb_generated_image.png",
    duration: "5-10 val.",
    durability: "",
  },
  {
    tag: "Interjeras",
    title: "Ozonavimas",
    description: "Salono ozonavimas — profesionalus kvapų, bakterijų, pelėsio ir alergenų pašalinimas ozono generatoriumi. Oras tampa švarus ir gaivus.",
    image: "https://media.base44.com/images/public/6a2e7525f0eb59e81e81c277/00d12b51a_generated_image.png",
    duration: "30-60 min.",
    durability: "",
  },
  {
    tag: "Interjeras",
    title: "Sausas salono valymas",
    description: "Kruopštus salono siurbimas, plastmasinių detalių ir dulkių valymas. Kiekvienas paviršius pasiekiamas ir išvalomas rankiniu būdu.",
    image: "https://media.base44.com/images/public/6a2e7525f0eb59e81e81c277/e4ca2d5e3_generated_image.png",
    duration: "2-4 val.",
    durability: "",
  },
  {
    tag: "Kėbulas",
    title: "Rankinis vaškavimas",
    description: "Tradicinė apsauga rankomis naudojant aukščiausios kokybės karnaubo vašką, suteikiantį išskirtinį gylį ir blizgesį.",
    image: "https://media.base44.com/images/public/6a2e7525f0eb59e81e81c277/579bd934f_generated_image.png",
    duration: "1-2 val.",
    durability: "2-3 mėn.",
  },
  {
    tag: "Kėbulas",
    title: "Stiklų Nano Danga",
    description: "Nano-danga stiklams, sukurianti hidrofobinį efektą — vanduo ir purvas nubėga akimirksniu. Pagerina matomumą lietingu oru ir sumažina ledo susidarymą žiemą.",
    image: "https://media.base44.com/images/public/6a2e7525f0eb59e81e81c277/ea843a4b2_generated_image.png",
    duration: "1-2 val.",
    durability: "6-12 mėn.",
  },
  {
    tag: "Kėbulas",
    title: "Žibintų poliravimas",
    description: "Pageltusių ir subraižytų žibintų optinio skaidrumo atkūrimas su UV apsauginiu sluoksniu.",
    image: "https://media.base44.com/images/public/6a2e7525f0eb59e81e81c277/f286143bf_generated_image.png",
    duration: "30 min - 1 val.",
    durability: "6-12 mėn.",
  },
];

export default function ServicesSection() {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const amount = 400;
    scrollRef.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section id="paslaugos" className="py-16 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="micro-line w-16 mb-8" />
          <p className="text-xs font-body tracking-[0.4em] uppercase text-primary mb-4">
            Mūsų paslaugos
          </p>
          <h2 className="font-display font-extrabold text-2xl md:text-5xl lg:text-6xl uppercase tracking-tight text-foreground">
            Preciziškas Meistriškumas
          </h2>
        </motion.div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>

        <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 left-0 right-0 justify-between pointer-events-none px-6">
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 glass rounded-full flex items-center justify-center pointer-events-auto hover:bg-primary/20 transition-colors"
              aria-label="Slinkti kairėn"
            >
              <ChevronLeft size={20} className="text-foreground" />
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 glass rounded-full flex items-center justify-center pointer-events-auto hover:bg-primary/20 transition-colors"
              aria-label="Slinkti dešinėn"
            >
              <ChevronRight size={20} className="text-foreground" />
            </button>
          )}
        </div>

        <div className="md:hidden flex justify-center gap-2 mt-2">
          {canScrollLeft && (
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 glass rounded-full flex items-center justify-center pointer-events-auto"
              aria-label="Slinkti kairėn"
            >
              <ChevronLeft size={18} className="text-muted-foreground" />
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scroll("right")}
              className="px-4 h-10 glass rounded-full flex items-center gap-1.5 pointer-events-auto"
              aria-label="Slinkti dešinėn"
            >
              <span className="text-[10px] font-body tracking-[0.2em] uppercase text-muted-foreground">Slink</span>
              <SwipeArrow size={14} className="text-primary" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
