"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { number: 3, suffix: "+", label: "Stages" },
  { number: 4, suffix: "+", label: "Projets" },
  { number: 1, suffix: "", label: "Master 1 SDIA" },
];

const education = [
  {
    period: "En cours",
    title: "Master 1 Science des Données et Intelligence Artificielle (SDIA)",
    school: "EMIT - Ecole de Management et d'Innovation Technologique",
  },
  {
    period: "2023 - 2025",
    title: "Licence d'Informatique",
    school: "EMIT - Ecole de Management et d'Innovation Technologique",
  },
];

const qualities = [
  { icon: "fas fa-search", name: "Esprit d'analyse" },
  { icon: "fas fa-check-double", name: "Rigueur" },
  { icon: "fas fa-user-shield", name: "Autonomie" },
  { icon: "fas fa-users", name: "Travail en équipe" },
  { icon: "fas fa-lightbulb", name: "Curiosité" },
  { icon: "fas fa-graduation-cap", name: "Capacité d'apprentissage" },
];

function AnimatedCounter({ target, suffix, delay }: { target: number; suffix: string; delay: number }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => {
      let start = 0;
      const duration = 1500;
      const step = (timestamp: number) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(eased * target));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay);
    return () => clearTimeout(timer);
  }, [isVisible, target, delay]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl font-bold gradient-text mb-1">
        {isVisible ? `${count}${suffix}` : `0${suffix}`}
      </div>
      <div className="text-text-muted text-sm">{target <= 1 ? (suffix ? "Master 1 SDIA" : "Master 1 SDIA") : ""}</div>
    </div>
  );
}

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 bg-surface-light/50" />
      <div className="max-w-[1200px] mx-auto px-5 relative z-10">
        <div
          className="text-center mb-14 transition-all duration-700"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <h2 className="text-4xl text-text mb-3">
            À propos de{" "}
            <span className="gradient-text">moi</span>
          </h2>
          <p className="text-text-muted text-sm max-w-md mx-auto">
            Mon parcours et ce qui me drive
          </p>
          <span className="block glow-line w-[100px] mx-auto mt-4" />
        </div>

        <div ref={sectionRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left column */}
          <div>
            <div
              className="transition-all duration-700"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateX(0)" : "translateX(-30px)",
                transitionDelay: "0.2s",
              }}
            >
              <p className="text-text-muted mb-6 leading-relaxed text-lg">
                Étudiant en Master 1 en Science des Données et Intelligence Artificielle (SDIA) à l&apos;EMIT,
                passionné par l&apos;intelligence artificielle, la data science et le développement d&apos;applications.
              </p>
              <p className="text-text-muted mb-8 leading-relaxed text-lg">
                Je possède des compétences en développement full stack, analyse de données et vision par ordinateur,
                acquises à travers plusieurs stages et projets académiques. Curieux, rigoureux et autonome,
                je recherche des opportunités me permettant de concevoir des solutions innovantes basées sur les données et l&apos;IA.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-5 mb-10">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="group relative rounded-2xl p-6 text-center border border-border/40 bg-surface-card/60 backdrop-blur-sm hover:border-primary/30 transition-all duration-500"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateY(0)" : "translateY(20px)",
                    transition: `all 0.6s ease ${0.4 + i * 0.1}s`,
                  }}
                >
                  <div className="text-3xl font-bold gradient-text mb-1">
                    <AnimatedCounter target={stat.number} suffix={stat.suffix} delay={600 + i * 200} />
                  </div>
                  <div className="text-text-muted text-sm">{stat.label}</div>
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: "0 0 25px rgba(102,126,234,0.1)" }} />
                </div>
              ))}
            </div>

            {/* Education */}
            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateX(0)" : "translateX(-30px)",
                transition: "all 0.7s ease 0.6s",
              }}
            >
              <h3 className="text-text text-xl font-semibold mb-5 flex items-center gap-2">
                <i className="fas fa-graduation-cap text-primary text-sm"></i>
                Formation
              </h3>
              <div className="relative flex flex-col gap-5">
                <div className="absolute left-[5px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-primary via-secondary to-primary/20" />
                {education.map((edu, i) => (
                  <div
                    key={edu.title}
                    className="relative flex gap-4 items-start pl-6"
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? "translateX(0)" : "translateX(-15px)",
                      transition: `all 0.5s ease ${0.8 + i * 0.15}s`,
                    }}
                  >
                    <div className="absolute left-0 top-2 w-[12px] h-[12px] rounded-full bg-gradient-to-r from-primary to-secondary border-2 border-surface z-10" />
                    <div>
                      <p className="text-primary text-sm font-medium mb-1">{edu.period}</p>
                      <p className="text-text font-semibold">{edu.title}</p>
                      <p className="text-text-muted text-sm">{edu.school}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column - Qualities */}
          <div>
            <h3
              className="text-text text-xl font-semibold mb-5 flex items-center gap-2 transition-all duration-700"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transitionDelay: "0.3s",
              }}
            >
              <i className="fas fa-star text-primary text-sm"></i>
              Qualités
            </h3>
            <div className="flex flex-col gap-3">
              {qualities.map((q, i) => (
                <div
                  key={q.name}
                  className="group relative flex items-center gap-4 p-4 rounded-xl border border-border/40 bg-surface-card/40 backdrop-blur-sm hover:border-primary/30 hover:bg-surface-card/80 transition-all duration-400 cursor-default"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateX(0)" : "translateX(30px)",
                    transition: `all 0.5s ease ${0.4 + i * 0.1}s`,
                  }}
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center shrink-0 group-hover:bg-primary/20 group-hover:border-primary/30 group-hover:scale-110 transition-all duration-300">
                    <i className={`${q.icon} text-primary text-xs`}></i>
                  </div>
                  <span className="text-text font-medium group-hover:text-primary transition-colors duration-300">{q.name}</span>
                  <i className="fas fa-arrow-right text-xs text-text-muted/0 group-hover:text-primary/50 ml-auto transition-all duration-300 group-hover:translate-x-1"></i>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
