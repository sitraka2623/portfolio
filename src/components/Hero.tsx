"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [mounted, setMounted] = useState(false);
  const fullText = "FANOMEZANTSOA\nMaminiaina Sitraka";
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    let index = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        if (index <= fullText.length) {
          setDisplayText(fullText.slice(0, index));
          index++;
        } else {
          clearInterval(interval);
        }
      }, 60);
      return () => clearInterval(interval);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const blink = setInterval(() => setShowCursor((c) => !c), 530);
    return () => clearInterval(blink);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const scrolled = window.pageYOffset;
        if (scrolled < window.innerHeight) {
          imageRef.current.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden pt-20"
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-surface to-secondary/5" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/30 rounded-full blur-[100px] animate-[floatA_8s_ease-in-out_infinite]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/30 rounded-full blur-[100px] animate-[floatB_10s_ease-in-out_infinite]" />

      {/* Floating geometric shapes */}
      <div className="absolute top-[15%] left-[10%] w-3 h-3 border border-primary/50 rotate-45 animate-[floatShape_6s_ease-in-out_infinite] opacity-0" style={{ animationDelay: "1.5s", opacity: mounted ? 0.8 : 0 }} />
      <div className="absolute top-[25%] right-[15%] w-2 h-2 bg-secondary/40 rounded-full animate-[floatShape_5s_ease-in-out_infinite_0.5s] opacity-0" style={{ animationDelay: "2s", opacity: mounted ? 0.7 : 0 }} />
      <div className="absolute bottom-[30%] left-[20%] w-4 h-4 border border-secondary/40 rounded-full animate-[floatShape_7s_ease-in-out_infinite_1s] opacity-0" style={{ animationDelay: "2.5s", opacity: mounted ? 0.6 : 0 }} />
      <div className="absolute top-[60%] right-[8%] w-2.5 h-2.5 border border-primary/40 rotate-12 animate-[floatShape_8s_ease-in-out_infinite_1.5s] opacity-0" style={{ animationDelay: "1.8s", opacity: mounted ? 0.7 : 0 }} />
      <div className="absolute top-[10%] right-[30%] w-1.5 h-1.5 bg-primary/30 rounded-full animate-[floatShape_9s_ease-in-out_infinite_2s] opacity-0" style={{ animationDelay: "3s", opacity: mounted ? 0.6 : 0 }} />

      <div className="max-w-[1200px] mx-auto px-5 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span
              className="text-primary font-semibold text-lg block mb-4 tracking-wider uppercase transition-all duration-700"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transitionDelay: "0.2s",
              }}
            >
              Bonjour, je suis
            </span>

            <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight mb-4">
              {displayText.split("\n").map((line, i) => (
                <span key={i} className="text-text">
                  {line}
                  {i === 0 && <br />}
                </span>
              ))}
              <span
                className={`inline-block w-[3px] h-[1em] bg-primary ml-1 transition-opacity duration-100 ${
                  showCursor ? "opacity-100" : "opacity-0"
                }`}
              />
            </h1>

            <h2
              className="text-[1.8rem] gradient-text mb-4 font-semibold transition-all duration-700"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transitionDelay: "1.5s",
              }}
            >
              Master 1 SDIA | Développeur Full-Stack & Data Scientist
            </h2>

            <p
              className="text-xl text-text-muted mb-8 leading-relaxed transition-all duration-700"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transitionDelay: "1.8s",
              }}
            >
              Étudiant en Master 1 Science des Données et Intelligence Artificielle à l&apos;EMIT
              <br />
              Passionné par l&apos;IA, la data science et le développement d&apos;applications innovantes
            </p>

            <div
              className="flex flex-wrap gap-4 mb-8"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.7s ease",
                transitionDelay: "2.1s",
              }}
            >
              <a
                href="#contact"
                className="group relative px-7 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-primary to-secondary text-white shadow-[0_8px_25px_rgba(102,126,234,0.35)] hover:shadow-[0_12px_35px_rgba(102,126,234,0.5)] hover:-translate-y-1 transition-all duration-300 overflow-hidden inline-flex items-center gap-2.5"
              >
                <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <i className="fas fa-paper-plane text-sm relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"></i>
                <span className="relative z-10">Me contacter</span>
              </a>
              <a
                href="/cv-fanomezantsoa.pdf"
                download
                className="group relative px-7 py-3.5 rounded-xl font-semibold bg-surface-card/80 text-text border border-border/60 hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(102,126,234,0.15)] transition-all duration-300 inline-flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <i className="fas fa-download text-xs text-primary group-hover:-translate-y-0.5 transition-transform duration-300"></i>
                </div>
                <span>Télécharger CV</span>
              </a>
              <a
                href="#projects"
                className="group relative px-7 py-3.5 rounded-xl font-semibold bg-surface-card/80 text-text border border-border/60 hover:border-secondary/50 hover:bg-secondary/10 hover:text-secondary hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(118,75,162,0.15)] transition-all duration-300 inline-flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 group-hover:scale-110 transition-all duration-300">
                  <i className="fas fa-folder-open text-xs text-secondary group-hover:translate-x-0.5 transition-transform duration-300"></i>
                </div>
                <span>Voir mes projets</span>
              </a>
            </div>

            <div
              className="flex gap-4"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.7s ease",
                transitionDelay: "2.4s",
              }}
            >
              <a
                href="https://www.linkedin.com/in/maminiaina-sitraka-fanomezantsoa-50459a318"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-xl text-text-muted border border-border hover:-translate-y-1.5 hover:text-[#0077b5] hover:border-[#0077b5]/50 hover:shadow-[0_0_20px_rgba(0,119,181,0.2)] hover:bg-[#0077b5]/5 transition-all duration-300"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a
                href="https://github.com/sitraka2623?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-xl text-text-muted border border-border hover:-translate-y-1.5 hover:text-text hover:border-text/50 hover:shadow-[0_0_20px_rgba(226,232,240,0.1)] hover:bg-text/5 transition-all duration-300"
              >
                <i className="fab fa-github"></i>
              </a>
              <a
                href="mailto:fanomezantsoamaminiainasitraka@gmail.com"
                className="w-11 h-11 flex items-center justify-center rounded-xl text-text-muted border border-border hover:-translate-y-1.5 hover:text-primary hover:border-primary/50 hover:shadow-[0_0_20px_rgba(102,126,234,0.2)] hover:bg-primary/5 transition-all duration-300"
              >
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>

          <div ref={imageRef} className="hidden lg:block">
            <div
              className="relative max-w-[380px] mx-auto transition-all duration-1000"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "scale(1) translateY(0)" : "scale(0.8) translateY(40px)",
                transitionDelay: "0.6s",
              }}
            >
              {/* Glow pulse */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-full opacity-20 blur-2xl animate-[pulse_4s_ease-in-out_infinite]" />

              {/* Spinning ring */}
              <div className="absolute -inset-2 bg-gradient-to-r from-primary via-secondary to-primary rounded-full opacity-30 animate-[spin_8s_linear_infinite]" />

              {/* Dashed orbit ring */}
              <div className="absolute -inset-6 border-2 border-dashed border-primary/10 rounded-full animate-[spin_20s_linear_infinite_reverse]" />

              {/* Orbiting dot */}
              <div className="absolute -inset-6 animate-[spin_4s_linear_infinite]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-primary rounded-full shadow-[0_0_10px_rgba(102,126,234,0.6)]" />
              </div>

              {/* Image */}
              <div className="relative w-[350px] h-[350px] rounded-full overflow-hidden border-4 border-primary/30 shadow-[0_0_40px_rgba(102,126,234,0.2)] hover:shadow-[0_0_60px_rgba(102,126,234,0.4)] hover:scale-105 transition-all duration-500">
                <Image
                  src="/images/profile.jpg"
                  alt="FANOMEZANTSOA Maminiaina Sitraka"
                  width={350}
                  height={350}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
