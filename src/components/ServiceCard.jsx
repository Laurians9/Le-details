import React, { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Shield } from "lucide-react";

export default function ServiceCard({ service, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex-shrink-0 w-[320px] md:w-[380px] overflow-hidden rounded-sm cursor-pointer"
    >
      <div className="relative h-[420px] md:h-[480px] overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        <motion.div
          initial={false}
          animate={{ opacity: hovered ? 1 : 0 }}
          className="absolute inset-0 bg-primary/10"
        />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6">
        <p className="text-[10px] font-body tracking-[0.3em] uppercase text-primary mb-2">
          {service.tag}
        </p>
        <h3 className="font-heading font-bold text-xl md:text-2xl text-foreground uppercase tracking-wide mb-3">
          {service.title}
        </h3>
        <p className="text-sm font-body text-muted-foreground leading-relaxed mb-4">
          {service.description}
        </p>

        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock size={12} className="text-primary" />
            <span>{service.duration}</span>
          </div>
          {service.durability && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Shield size={12} className="text-primary" />
              <span>{service.durability}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
