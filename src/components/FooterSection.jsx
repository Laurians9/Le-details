import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function FooterSection() {
  return (
    <footer id="kontaktai" className="relative py-24 md:py-32 overflow-hidden bg-black">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-display font-extrabold text-[15vw] md:text-[12vw] uppercase tracking-tighter text-foreground/[0.03] whitespace-nowrap">
          LE DETAIL'S
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 md:gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <img src="https://media.base44.com/images/public/6a2e7525f0eb59e81e81c277/b243a8379_IMG_0002.jpeg" alt="LE DETAIL'S" className="h-14 w-auto mb-6" />
            <p className="text-sm font-body text-muted-foreground leading-relaxed">
              Profesionali auto detailingo studija. Tobulumas kiekviename centimetre.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="space-y-4">
            <h4 className="text-xs font-body tracking-[0.3em] uppercase text-primary mb-6">Kontaktai</h4>
            <a href="https://maps.google.com/?q=Laisvės+pr.+79F,+Vilnius" target="_blank" rel="noreferrer" className="flex items-start gap-3 group">
              <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm font-body text-muted-foreground group-hover:text-primary transition-colors">Laisvės Pr 79F, Vilnius</p>
            </a>
            <a href="tel:+37060596277" className="flex items-center gap-3 group">
              <Phone size={16} className="text-primary flex-shrink-0" />
              <p className="text-sm font-body text-muted-foreground group-hover:text-primary transition-colors">+370 605 96 277</p>
            </a>
            <a href="mailto:auto.ledetails@gmail.com" className="flex items-center gap-3 group">
              <Mail size={16} className="text-primary flex-shrink-0" />
              <p className="text-sm font-body text-muted-foreground group-hover:text-primary transition-colors">auto.ledetails@gmail.com</p>
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-4">
            <h4 className="text-xs font-body tracking-[0.3em] uppercase text-primary mb-6">Darbo laikas</h4>
            <div className="flex items-start gap-3">
              <Clock size={16} className="text-primary mt-0.5 flex-shrink-0" />
              <div className="text-sm font-body text-muted-foreground space-y-1">
                <p>Pirmad. – Penktad.: 09:00 – 18:00</p>
                <p>Šeštadienis: 11:00 – 17:00</p>
                <p>Sekmadienis: Nedirbame</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="micro-line w-full mt-16 mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-body text-muted-foreground/60">© 2024 LE DETAIL'S. Visos teisės saugomos.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs font-body text-muted-foreground/60 hover:text-primary transition-colors">Privatumo politika</a>
            <a href="#" className="text-xs font-body text-muted-foreground/60 hover:text-primary transition-colors">Sąlygos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
