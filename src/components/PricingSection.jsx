import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Droplets, Zap, Car, Shield, Sun, Wind, Cloud } from "lucide-react";

const services = [
  { icon: Sparkles, name: "Cheminis Salono Valymas", price: "nuo 130€", description: "Profesionalus cheminis salono valymas, pašalinant giliai įsisenėjusias dėmes ir kvapus." },
  { icon: Cloud, name: "Ozonavimas", price: "nuo 30€", description: "Salono ozonavimas ozono generatoriumi — pašalina kvapus, bakterijas, pelėsį ir alergenus." },
  { icon: Sun, name: "Žibintų Poliravimas", price: "nuo 20€", description: "Subraišytų žibintų poliravimas ir optinio skaidrumo atkūrimas." },
  { icon: Wind, name: "Stiklų Nano Danga", price: "nuo 15€", description: "Nano-danga stiklams, sukurianti hidrofobinį efektą — vanduo ir purvas nubėga akimirksniu." },
  { icon: Droplets, name: "Sausas Salono Valymas", price: "nuo 50€", description: "Kruopštus salono siurbimas, plastmasinių detalių ir dulkių valymas rankiniu būdu." },
  { icon: Car, name: "Kėbulo Poliravimas", price: "nuo 150€", description: "Profesionali dažų korekcija, pašalinanti swirl žymes, smulkius įbrėžimus ir oksidaciją." },
  { icon: Shield, name: "Rankinis Vaškavimas", price: "30€", description: "Tradicinė apsauga rankomis naudojant aukščiausios kokybės karnaubo vašką giliam blizgesiui." },
  { icon: Zap, name: "Kėbulo Keramikos Dengimas", price: "nuo 100€", description: "Nano-keramikos danga, sukurianti hidrofobinį apsauginį sluoksnį iki 2 metų trukmei." },
];

export default function PricingSection() {
  return (
    <section className="py-16 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="micro-line w-16 mx-auto mb-8" />
          <p className="text-xs font-body tracking-[0.4em] uppercase text-primary mb-4">
            Kainoraštis
          </p>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl lg:text-6xl uppercase tracking-tight text-foreground">
            Mūsų paslaugos
          </h2>
        </motion.div>

        <div className="space-y-3">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group glass rounded-sm p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8 hover:border-primary/20 transition-all duration-300"
            >
              <div className="flex items-center gap-4 md:gap-6 flex-1 min-w-0">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-sm bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <service.icon size={20} className="text-primary" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading font-bold text-base md:text-lg text-foreground uppercase tracking-wide">
                    {service.name}
                  </h3>
                  <p className="text-sm font-body text-muted-foreground mt-1 md:line-clamp-2 lg:line-clamp-none">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 md:gap-6 flex-shrink-0">
                <span className="font-display font-bold text-lg md:text-xl text-primary whitespace-nowrap">
                  {service.price}
                </span>
                <a
                  href="#booking"
                  className="px-5 py-2 text-xs font-heading font-semibold tracking-wider uppercase border border-foreground/20 text-muted-foreground hover:border-primary hover:text-primary transition-all whitespace-nowrap"
                >
                  Užsakyti
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
