import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";
import { BOOKING_EMAIL, WEB3FORMS_KEY } from "@/config";
import { Car, Wrench, User, ChevronRight, ChevronLeft, Check, Loader2 } from "lucide-react";

const vehicleTypes = ["Sedanas", "SUV", "Kupė", "Kabrioletas", "Pikapas", "Mikroautobusas"];
const concerns = [
  "Cheminis valymas",
  "Žibintų poliravimas",
  "Sausas salono valymas",
  "Kėbulo poliravimas",
  "Rankinis vaškavimas",
  "Kėbulo keramikos dengimas",
];

export default function BookingSection() {
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    vehicle_type: "",
    vehicle_brand: "",
    concern: "",
    client_name: "",
    client_phone: "",
    client_email: "",
    preferred_date: "",
    notes: "",
  });

  const updateForm = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const canNext = () => {
    if (step === 0) return form.vehicle_type && form.vehicle_brand;
    if (step === 1) return form.concern;
    if (step === 2) return form.client_name && form.client_phone;
    return false;
  };

  const buildBody = () =>
    `Gauta nauja rezervacija:\n\n` +
    `Transporto tipas: ${form.vehicle_type}\n` +
    `Markė ir modelis: ${form.vehicle_brand}\n` +
    `Paslauga: ${form.concern}\n` +
    `Kliento vardas: ${form.client_name}\n` +
    `Telefonas: ${form.client_phone}\n` +
    `El. paštas: ${form.client_email || "—"}\n` +
    `Pageidaujama data: ${form.preferred_date || "—"}\n` +
    `Papildomi komentarai: ${form.notes || "—"}`;

  const handleSubmit = async () => {
    setSubmitting(true);
    const subject = `Nauja rezervacija – ${form.vehicle_brand || "Automobilis"}`;

    try {
      if (WEB3FORMS_KEY) {
        // Siuntimas per Web3Forms (be backend'o).
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject,
            from_name: form.client_name,
            email: form.client_email || undefined,
            message: buildBody(),
            ...form,
          }),
        });
        const data = await res.json();
        if (!data.success) throw new Error(data.message || "Siuntimo klaida");
      } else {
        // Atsarginis variantas — atidaromas naudotojo el. pašto klientas.
        const mailto = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBody())}`;
        window.location.href = mailto;
      }

      setSubmitted(true);
      toast({ title: "Užklausa išsiųsta!", description: "Susisieksime su jumis artimiausiu metu." });
    } catch (e) {
      toast({ title: "Klaida", description: "Bandykite dar kartą arba skambinkite mums.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const steps = [
    { icon: Car, label: "Automobilis" },
    { icon: Wrench, label: "Paslauga" },
    { icon: User, label: "Kontaktai" },
  ];

  if (submitted) {
    return (
      <section id="booking" className="py-16 md:py-28">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-sm p-12 md:p-16"
          >
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Check className="text-primary" size={28} />
            </div>
            <h3 className="font-display font-bold text-3xl uppercase text-foreground mb-4">
              Ačiū!
            </h3>
            <p className="text-muted-foreground font-body">
              Jūsų užklausa gauta. Susisieksime su jumis per 24 valandas ir sutarsime vizitą.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-16 md:py-32">
      <div className="max-w-2xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 md:mb-12"
        >
          <div className="micro-line w-16 mx-auto mb-6 md:mb-8" />
          <p className="text-xs font-body tracking-[0.4em] uppercase text-primary mb-4">
            Rezervacija
          </p>
          <h2 className="font-display font-extrabold text-2xl md:text-5xl uppercase tracking-tight text-foreground">
            Užsisakykite vizitą
          </h2>
        </motion.div>

        <div className="flex items-center justify-center gap-3 mb-10">
          {steps.map((s, i) => (
            <React.Fragment key={i}>
              <div
                className={`flex items-center gap-2 px-4 py-2 rounded-sm transition-all ${
                  i === step
                    ? "glass text-primary"
                    : i < step
                    ? "text-primary/60"
                    : "text-muted-foreground/40"
                }`}
              >
                <s.icon size={16} />
                <span className="text-xs font-body tracking-wider uppercase hidden sm:inline">
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-8 h-px ${i < step ? "bg-primary/60" : "bg-border"}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="glass rounded-sm p-8 md:p-10">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div>
                  <label className="text-xs font-body tracking-wider uppercase text-muted-foreground mb-3 block">Transporto tipas</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {vehicleTypes.map((v) => (
                      <button key={v} onClick={() => updateForm("vehicle_type", v)} className={`py-3 px-4 text-sm font-body rounded-sm transition-all ${form.vehicle_type === v ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>{v}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-body tracking-wider uppercase text-muted-foreground mb-3 block">Markė ir modelis</label>
                  <input type="text" value={form.vehicle_brand} onChange={(e) => updateForm("vehicle_brand", e.target.value)} placeholder="pvz., BMW M4 Competition" className="w-full bg-muted border-none rounded-sm px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <div>
                  <label className="text-xs font-body tracking-wider uppercase text-muted-foreground mb-3 block">Ko jums reikia?</label>
                  <div className="grid grid-cols-2 gap-2">
                    {concerns.map((c) => (
                      <button key={c} onClick={() => updateForm("concern", c)} className={`py-3 px-4 text-sm font-body rounded-sm transition-all ${form.concern === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>{c}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-body tracking-wider uppercase text-muted-foreground mb-3 block">Pageidaujama data</label>
                  <input type="date" value={form.preferred_date} onChange={(e) => updateForm("preferred_date", e.target.value)} className="w-full bg-muted border-none rounded-sm px-4 py-3 text-sm font-body text-foreground focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                <div>
                  <label className="text-xs font-body tracking-wider uppercase text-muted-foreground mb-3 block">Jūsų vardas</label>
                  <input type="text" value={form.client_name} onChange={(e) => updateForm("client_name", e.target.value)} placeholder="Vardas Pavardė" className="w-full bg-muted border-none rounded-sm px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="text-xs font-body tracking-wider uppercase text-muted-foreground mb-3 block">Telefono numeris</label>
                  <input type="tel" value={form.client_phone} onChange={(e) => updateForm("client_phone", e.target.value)} placeholder="+370 6XX XXXXX" className="w-full bg-muted border-none rounded-sm px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="text-xs font-body tracking-wider uppercase text-muted-foreground mb-3 block">El. paštas (neprivaloma)</label>
                  <input type="email" value={form.client_email} onChange={(e) => updateForm("client_email", e.target.value)} placeholder="el.pastas@email.com" className="w-full bg-muted border-none rounded-sm px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="text-xs font-body tracking-wider uppercase text-muted-foreground mb-3 block">Papildomi komentarai</label>
                  <textarea rows={3} value={form.notes} onChange={(e) => updateForm("notes", e.target.value)} placeholder="Aprašykite savo poreikius..." className="w-full bg-muted border-none rounded-sm px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between mt-8">
            <button onClick={() => setStep((s) => s - 1)} className={`flex items-center gap-2 px-5 py-2.5 text-sm font-body tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors ${step === 0 ? "invisible" : ""}`}>
              <ChevronLeft size={16} />
              Atgal
            </button>

            {step < 2 ? (
              <button onClick={() => setStep((s) => s + 1)} disabled={!canNext()} className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground text-sm font-heading font-semibold tracking-wider uppercase disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90 transition-all">
                Toliau
                <ChevronRight size={16} />
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={!canNext() || submitting} className="flex items-center gap-2 px-8 py-2.5 bg-primary text-primary-foreground text-sm font-heading font-semibold tracking-wider uppercase disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90 transition-all">
                {submitting ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                Siųsti užklausą
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
