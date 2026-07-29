"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

const contactItems = [
  { icon: "fas fa-envelope", text: "fanomezantsoamaminiainasitraka@gmail.com", href: "mailto:fanomezantsoamaminiainasitraka@gmail.com" },
  { icon: "fas fa-phone", text: "038 78 250 55", href: "tel:+261387825055" },
  { icon: "fas fa-map-marker-alt", text: "Fianarantsoa, Madagascar", href: "#" },
  { icon: "fab fa-linkedin", text: "LinkedIn", href: "https://www.linkedin.com/in/maminiaina-sitraka-fanomezantsoa-50459a318" },
];

const SERVICE_ID = "service_8cydneo";
const TEMPLATE_ID = "template_dmcex0e";
const PUBLIC_KEY = "jIbCr64ofOWFsd7X5";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current!, PUBLIC_KEY);
      setStatus("sent");
      formRef.current?.reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-[1200px] mx-auto px-5">
        <h2 className="text-4xl text-center mb-12 text-text">
          Contactez{" "}
          <span className="gradient-text">moi</span>
          <span className="block glow-line w-[100px] mx-auto mt-4" />
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12">
          <div>
            <h3 className="text-[1.8rem] text-text mb-6">Restons en contact!</h3>
            <p className="text-text-muted mb-8 leading-relaxed">
              Je suis toujours ouvert aux nouvelles opportunités et collaborations.
              N&apos;hésitez pas à me contacter pour discuter de vos projets.
            </p>
            <div className="flex flex-col gap-5">
              {contactItems.map((item) => (
                <a
                  key={item.text}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 text-text-muted group hover:text-primary transition-colors"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary rounded-xl group-hover:bg-primary/20 transition-colors shrink-0">
                    <i className={item.icon}></i>
                  </div>
                  <span className="group-hover:text-primary transition-colors">{item.text}</span>
                </a>
              ))}
            </div>
          </div>
          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
            <input
              type="text"
              name="from_name"
              placeholder="Votre nom"
              required
              className="w-full px-6 py-4 border border-border bg-surface-card rounded-xl font-[inherit] text-base text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_20px_rgba(102,126,234,0.1)] transition-all duration-300"
            />
            <input
              type="email"
              name="from_email"
              placeholder="Votre email"
              required
              className="w-full px-6 py-4 border border-border bg-surface-card rounded-xl font-[inherit] text-base text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_20px_rgba(102,126,234,0.1)] transition-all duration-300"
            />
            <input
              type="text"
              name="subject"
              placeholder="Sujet"
              className="w-full px-6 py-4 border border-border bg-surface-card rounded-xl font-[inherit] text-base text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_20px_rgba(102,126,234,0.1)] transition-all duration-300"
            />
            <textarea
              name="message"
              placeholder="Votre message"
              rows={5}
              required
              className="w-full px-6 py-4 border border-border bg-surface-card rounded-xl font-[inherit] text-base text-text placeholder:text-text-muted/50 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_20px_rgba(102,126,234,0.1)] resize-none transition-all duration-300"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="self-start px-8 py-3 rounded-full font-semibold bg-gradient-to-r from-primary to-secondary text-white shadow-[0_10px_30px_rgba(102,126,234,0.3)] hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(102,126,234,0.5)] transition-all duration-300 disabled:opacity-70 cursor-pointer"
              style={
                status === "sent"
                  ? { background: "linear-gradient(135deg, #48bb78, #38a169)" }
                  : status === "error"
                    ? { background: "linear-gradient(135deg, #e53e3e, #c53030)" }
                    : undefined
              }
            >
              {status === "idle" && "Envoyer le message"}
              {status === "sending" && "Envoi en cours..."}
              {status === "sent" && "Message envoyé!"}
              {status === "error" && "Erreur, réessayez"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
