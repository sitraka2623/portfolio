"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const projects = [
  {
    image: "/images/portfolio.png",
    title: "Portfolio Personnel",
    desc: "Portfolio personnel moderne avec Next.js, animations au scroll et thème sombre élégant.",
    tech: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "React 19"],
    github: "https://github.com/sitraka2623?tab=repositories",
    color: "#10b981",
  },
  {
    image: "/images/sco1.png",
    title: "Gestion de Scolarité",
    desc: "Application web complète de gestion de scolarité : étudiants, notes, inscriptions, paiements.",
    tech: ["Next.js 15", "Prisma", "MySQL", "Auth.js"],
    github: "https://github.com/sitraka2623?tab=repositories",
    color: "#667eea",
  },
  {
    image: "/images/karibotel.png",
    title: "Karibotel",
    desc: "Réservation d'hôtel en ligne avec dashboard admin, gestion des chambres et emails.",
    tech: ["Next.js", "Prisma ORM", "NextAuth.js", "MySQL"],
    github: "https://github.com/sitraka2623?tab=repositories",
    color: "#8b5cf6",
  },
  {
    image: "/images/tracker.png",
    title: "Price Tracker",
    desc: "Surveillance de prix via web scraping avec alertes email et tâches planifiées.",
    tech: ["Python", "Django", "BeautifulSoup", "Selenium"],
    github: "https://github.com/sitraka2623?tab=repositories",
    color: "#06b6d4",
  },
  {
    image: "/images/route.png",
    title: "Trafic Routier",
    desc: "Détection et comptage automatique des véhicules avec YOLOv8 et estimation du trafic en temps réel.",
    tech: ["Python", "YOLOv8", "OpenCV", "Django REST", "Chart.js"],
    github: "https://github.com/sitraka2623?tab=repositories",
    color: "#f59e0b",
  },
  {
    image: "/images/bi.png",
    title: "Analyse Hospitalière",
    desc: "Dashboard interactif Power BI pour l'analyse des données hospitalières : indicateurs de performance, suivi des admissions et visualisations dynamiques.",
    tech: ["Power BI", "MySQL", "Excel", "Python"],
    github: "https://github.com/sitraka2623?tab=repositories",
    color: "#e8590c",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const [imgError, setImgError] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="group rounded-2xl overflow-hidden border border-border/40 bg-surface-card/60 backdrop-blur-sm hover:border-primary/30 hover:-translate-y-2 transition-all duration-500"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(25px)",
        transition: `all 0.5s ease ${index * 0.1}s`,
      }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        {!imgError ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-surface-card to-secondary/10">
            <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-2">
              <i className="fas fa-code text-xl text-primary/30"></i>
            </div>
            <span className="text-xs text-text-muted/50">Capture à ajouter</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-card/90 via-transparent to-transparent" />

        {/* GitHub button */}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-lg bg-surface/70 backdrop-blur-sm border border-border/50 text-text-muted opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 hover:text-white hover:bg-primary hover:border-primary transition-all duration-300"
        >
          <i className="fab fa-github text-xs"></i>
        </a>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-text mb-2 group-hover:text-primary transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-text-muted text-sm leading-relaxed mb-4 line-clamp-2">
          {project.desc}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 text-[0.68rem] font-medium rounded-md"
              style={{
                backgroundColor: `${project.color}12`,
                color: project.color,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTitleVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 bg-surface-light/30" />
      <div className="max-w-[1100px] mx-auto px-5 relative z-10">
        <div
          ref={titleRef}
          className="text-center mb-14 transition-all duration-700"
          style={{
            opacity: titleVisible ? 1 : 0,
            transform: titleVisible ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <h2 className="text-4xl text-text mb-3">
            Mes{" "}
            <span className="gradient-text">Projets</span>
          </h2>
          <p className="text-text-muted text-sm max-w-md mx-auto">
            Sélection de projets qui reflètent mon parcours
          </p>
          <span className="block glow-line w-[100px] mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
