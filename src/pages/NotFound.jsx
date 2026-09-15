import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-body tracking-[0.4em] uppercase text-primary mb-4">404</p>
      <h1 className="font-display font-extrabold text-4xl md:text-6xl uppercase tracking-tight text-foreground mb-6">
        Puslapis nerastas
      </h1>
      <p className="text-sm font-body text-muted-foreground mb-8 max-w-md">
        Atsiprašome, tokio puslapio nėra. Grįžkite į pagrindinį puslapį.
      </p>
      <Link
        to="/"
        className="px-8 py-3.5 bg-primary text-primary-foreground font-heading font-semibold text-sm tracking-widest uppercase hover:bg-primary/90 transition-all"
      >
        Į pradžią
      </Link>
    </div>
  );
}
