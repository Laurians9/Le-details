import React from "react";
import { motion } from "framer-motion";
import { Award, Droplets, Gem, Clock } from "lucide-react";

const stats = [
  { icon: Award, value: "200+", label: "Atliktų darbų" },
  { icon: Droplets, value: "100%", label: "Kokybiškos medžiagos" },
  { icon: Gem, value: "Premium", label: "Aptarnavimas", small: true },
  { icon: Clock, value: "2024", label: "Metai nuo įkūrimo" },
];

export default function AboutSection() {
  return (
    <section id="apie" className="py-16 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="micro-line w-16 mb-8" />
            <p className="text-xs font-body tracking-[0.4em] uppercase text-primary mb-4">
              Apie mus
            </p>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-foreground mb-6">
              Aistra <span className="text-gradient-violet">detalėms</span>
            </h2>
            <div className="space-y-5 text-base font-body font-light text-muted-foreground leading-relaxed">
              <p>
                LE DETAIL'S — tai profesionali auto detailingo studija, kurioje kiekvienas automobilis traktuojamas kaip meno kūrinys. Mūsų misija — atskleisti ir išsaugoti jūsų automobilio grožį naudojant pačias naujausias technologijas ir aukščiausios kokybės produktus.
              </p>
              <p>
                Nuo keramikos dangų iki giluminio valymo — kiekvienas procesas atliekamas kruopščiai, nesiskubant, siekiant tobulo rezultato. Mes ne tik valome automobilius — mes restauruojame jų sielą.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-primary/10 border border-primary/20">
                  <Gem className="w-4 h-4 text-primary" />
                  <span className="text-sm font-heading font-semibold tracking-wide text-primary uppercase">
                    Nemokama automobilio būklės apžiūra
                  </span>
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass rounded-sm p-6 md:p-8 text-center"
              >
                <stat.icon className="w-6 h-6 text-primary mx-auto mb-4" />
                <p className={`font-display font-bold ${stat.small ? "text-lg md:text-xl" : "text-2xl md:text-3xl"} text-foreground mb-1`}>
                  {stat.value}
                </p>
                <p className={`font-body tracking-wider uppercase text-muted-foreground ${stat.small ? "text-[9px]" : "text-xs"}`}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
