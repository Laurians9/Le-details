import React from "react";
import { motion } from "framer-motion";
import { Gem } from "lucide-react";

export default function FreeInspectionBanner() {
  return (
    <section className="py-10 md:py-16">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass rounded-sm p-8 md:p-12 flex flex-col md:flex-row items-center gap-6 md:gap-10 text-center md:text-left"
        >
          <div className="w-14 h-14 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
            <Gem className="w-7 h-7 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-foreground mb-2">
              Nemokama automobilio būklės apžiūra
            </h3>
            <p className="text-sm md:text-base font-body font-light text-muted-foreground leading-relaxed max-w-2xl">
              Kiekvienam klientui siūlome nemokamą išsamią automobilio būklės apžiūrą — įvertinsime dažų, salono ir stiklų būklę bei rekomenduosime tinkamiausias priežiūros paslaugas.
            </p>
          </div>
          <a
            href="#booking"
            className="px-6 py-3 text-xs font-heading font-semibold tracking-wider uppercase border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all whitespace-nowrap"
          >
            Užsiregistruoti
          </a>
        </motion.div>
      </div>
    </section>
  );
}
