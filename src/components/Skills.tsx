"use client";

import { useEffect, useRef, useState } from "react";

const categories = [
  {
    icon: "fas fa-code",
    title: "Web & API",
    color: "#667eea",
    skills: [
      { name: "React / Next.js", level: 82 },
      { name: "Spring Boot", level: 72 },
      { name: "Node.js", level: 68 },
      { name: "Django", level: 78 },
      { name: "Tailwind CSS", level: 85 },
    ],
  },
  {
    icon: "fas fa-brain",
    title: "IA & Data Science",
    color: "#8b5cf6",
    skills: [
      { name: "Machine Learning", level: 75 },
      { name: "Deep Learning", level: 70 },
      { name: "OpenCV / YOLOv8", level: 80 },
      { name: "Analyse de données", level: 83 },
    ],
  },
  {
    icon: "fas fa-laptop-code",
    title: "Langages",
    color: "#06b6d4",
    skills: [
      { name: "Python", level: 85 },
      { name: "JavaScript (ES6+)", level: 78 },
      { name: "Java", level: 65 },
      { name: "C#", level: 62 },
      { name: "SQL", level: 76 },
    ],
  },
  {
    icon: "fas fa-tools",
    title: "Outils",
    color: "#f59e0b",
    skills: [
      { name: "Git / GitHub", level: 82 },
      { name: "Docker", level: 68 },
      { name: "KoboToolbox", level: 65 },
      { name: "Airtable", level: 70 },
    ],
  },
];

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className="group/skill flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <span className="font-medium text-text-muted text-sm group-hover/skill:text-text transition-colors duration-300">
          {name}
        </span>
        <span
          className="text-xs font-semibold tabular-nums transition-all duration-700"
          style={{ color, opacity: isVisible ? 1 : 0 }}
        >
          {isVisible ? `${level}%` : "0%"}
        </span>
      </div>
      <div className="h-2 bg-surface rounded-full overflow-hidden border border-border/30">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out relative"
          style={{
            width: isVisible ? `${level}%` : "0%",
            background: `linear-gradient(90deg, ${color}60, ${color})`,
            boxShadow: isVisible ? `0 0 12px ${color}40` : "none",
          }}
        >
          <div
            className="absolute inset-0 rounded-full opacity-0 group-hover/skill:opacity-100 transition-opacity duration-300"
            style={{ background: `linear-gradient(90deg, ${color}80, ${color})` }}
          />
        </div>
      </div>
    </div>
  );
}

function SkillCard({ cat, index }: { cat: typeof categories[number]; index: number }) {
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
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative group rounded-2xl overflow-hidden border border-border/40 bg-surface-card/60 backdrop-blur-sm hover:border-transparent transition-all duration-500"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s ease ${index * 0.15}s`,
      }}
    >
      {/* Top accent line */}
      <div
        className="h-[2px] w-full transition-all duration-700"
        style={{
          background: `linear-gradient(90deg, transparent, ${cat.color}, transparent)`,
          opacity: isVisible ? 1 : 0,
          transitionDelay: `${index * 0.15 + 0.3}s`,
        }}
      />

      <div className="p-7">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
            style={{
              backgroundColor: `${cat.color}15`,
              border: `1px solid ${cat.color}25`,
            }}
          >
            <i className={`${cat.icon} text-sm`} style={{ color: cat.color }} />
          </div>
          <div>
            <h3 className="text-text font-semibold text-base">{cat.title}</h3>
            <p className="text-text-muted text-xs">{cat.skills.length} compétences</p>
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-col gap-4">
          {cat.skills.map((skill, i) => (
            <SkillBar
              key={skill.name}
              name={skill.name}
              level={skill.level}
              color={cat.color}
              delay={isVisible ? i * 100 + index * 150 + 400 : 0}
            />
          ))}
        </div>
      </div>

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ boxShadow: `inset 0 0 30px ${cat.color}08, 0 0 30px ${cat.color}10` }}
      />
    </div>
  );
}

export default function Skills() {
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
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 bg-surface-light/30" />
      <div className="max-w-[1200px] mx-auto px-5 relative z-10">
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
            <span className="gradient-text">Compétences</span>
          </h2>
          <p className="text-text-muted text-sm max-w-md mx-auto">
            Technologies et outils que je maîtrise
          </p>
          <span className="block glow-line w-[100px] mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <SkillCard key={cat.title} cat={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
