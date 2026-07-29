"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const experiences = [
  {
    logo: "/images/az.png",
    role: "Stagiaire Data",
    company: "AZ+ Madagascar",
    period: "Juin 2024 - Août 2024",
    location: "Fianarantsoa, Madagascar",
    tasks: [
      "Analyse de données et simulation de profits",
      "Développement de scripts Python pour le traitement et la visualisation des données",
    ],
    stack: ["Python", "NumPy", "Matplotlib"],
  },
  {
    logo: "/images/aris.jpg",
    role: "Stagiaire Développeur Fullstack",
    company: "Aris Concept Compagny",
    period: "Juin 2025 - Sept 2025",
    location: "Antananarivo, Madagascar",
    tasks: [
      "Développement d'un agent Windows en C#/.NET",
      "Conception d'une API REST avec Spring Boot",
      "Développement d'interfaces avec React.js et Electron",
      "Gestion de la base MySQL et authentification JWT",
    ],
    stack: ["C#", ".NET", "Spring Boot", "React.js", "Electron", "MySQL", "Docker"],
  },
  {
    logo: "/images/pjl.jpg",
    role: "Stagiaire IT - Gestion des données",
    company: "ONG Projet Jeune Leader",
    period: "Mars 2026 - En cours",
    location: "Fianarantsoa, Madagascar",
    tasks: [
      "Contrôle, nettoyage et gestion des bases de données",
      "Administration des données collectées avec KoboCollect et Airtable",
      "Participation à la mise en place d'un entrepôt de données pour les audits internes",
      "Sécurisation et organisation des données",
    ],
    stack: ["KoboCollect", "Airtable", "Google Sheet", "Power BI"],
  },
];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    ref.current?.querySelectorAll(".exp-card").forEach((el) => {
      el.classList.add("opacity-0");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-[1200px] mx-auto px-5 relative z-10">
        <h2 className="text-4xl text-center mb-16 text-text">
          <span className="gradient-text">Expériences</span>
          <span className="block glow-line w-[100px] mx-auto mt-4" />
        </h2>

        <div ref={ref} className="relative">
          <div className="absolute left-6 md:left-1/2 md:-translate-x-[1px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-secondary to-primary/20" />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.company}
                className={`exp-card relative flex flex-col md:flex-row items-start gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className={`md:w-1/2 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                  <div className={`glass-card rounded-2xl p-8 hover:border-primary/30 transition-all duration-300 ${index % 2 !== 0 ? "md:ml-auto" : ""}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 relative rounded-xl shrink-0 overflow-hidden bg-surface-card border border-border/50">
                        <Image
                          src={exp.logo}
                          alt={exp.company}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="text-left">
                        <p className="text-primary text-sm font-medium">{exp.period}</p>
                        <p className="text-text-muted text-xs">{exp.location}</p>
                      </div>
                    </div>
                    <h3 className="text-text text-xl font-semibold mb-1">{exp.role}</h3>
                    <p className="text-primary/80 font-medium mb-4">{exp.company}</p>
                    <ul className="flex flex-col gap-2 mb-6">
                      {exp.tasks.map((task) => (
                        <li key={task} className="flex items-start gap-2 text-text-muted text-sm">
                          <span className="text-primary mt-1 text-xs">▸</span>
                          {task}
                        </li>
                      ))}
                    </ul>
                    <div className="flex gap-2 flex-wrap">
                      {exp.stack.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-[0.75rem] font-medium"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-primary to-secondary border-4 border-surface z-10" />

                <div className="md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
