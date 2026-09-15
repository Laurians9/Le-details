import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HERO_IMG = "https://media.base44.com/images/public/6a2e7525f0eb59e81e81c277/9db708243_generated_726311eb.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt="Luxury car in professional detailing studio"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/30 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/40" />
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center pt-24 sm:pt-20" style={{ transform: 'translateY(-3vh)' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="micro-line w-16 mx-auto mb-5" />
          <p className="text-[10px] md:text-sm font-body tracking-[0.3em] sm:tracking-[0.4em] uppercase text-muted-foreground mb-5">
            Auto Detailing Studija
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold text-[2rem] sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl tracking-tight leading-none uppercase"
        >
          <span className="text-foreground">Tobulumas</span>
          <br />
          <span className="text-gradient-violet">be kompromisų</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-xl text-sm md:text-lg font-body font-light text-foreground/90 leading-relaxed px-4"
        >
          Ten, kur prasideda detalės.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-8 flex flex-col sm:flex-row gap-3 px-4"
        >
          <a
            href="#booking"
            className="px-8 py-3.5 bg-primary text-primary-foreground font-heading font-semibold text-xs sm:text-sm tracking-widest uppercase hover:bg-primary/90 transition-all"
          >
            Rezervuoti vizitą
          </a>
          <a
            href="#paslaugos"
            className="px-8 py-3.5 border border-foreground/20 text-foreground font-heading font-semibold text-xs sm:text-sm tracking-widest uppercase hover:border-primary hover:text-primary transition-all"
          >
            Paslaugos
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}
