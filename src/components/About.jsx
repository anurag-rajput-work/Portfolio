import React from "react";
import {
  FaReact, FaNodeJs, FaDocker, FaGitAlt, FaLinux, FaHtml5, FaCss3Alt,
} from "react-icons/fa";
import {
  SiDjango, SiMongodb, SiMysql, SiSqlite, SiTailwindcss, SiJavascript,
  SiExpress, SiNetlify, SiC, SiCplusplus,
} from "react-icons/si";
import { DiPython } from "react-icons/di";
import { HiBriefcase, HiChip, HiCode } from "react-icons/hi";
import { MdLocationOn } from "react-icons/md";

const skillCategories = [
  {
    label: "Languages",
    icon: <HiCode className="icon-md" />,
    skills: [
      { icon: <DiPython />, name: "Python" },
      { icon: <SiJavascript />, name: "JavaScript" },
      { icon: <SiC />, name: "C" },
      { icon: <SiCplusplus />, name: "C++" },
    ],
  },
  {
    label: "Frontend",
    icon: <FaReact className="icon-md" />,
    skills: [
      { icon: <FaHtml5 />, name: "HTML" },
      { icon: <FaCss3Alt />, name: "CSS" },
      { icon: <SiTailwindcss />, name: "Tailwind" },
      { icon: <FaReact />, name: "React" },
    ],
  },
  {
    label: "Backend",
    icon: <FaNodeJs className="icon-md" />,
    skills: [
      { icon: <SiDjango />, name: "Django" },
      { icon: <FaNodeJs />, name: "Node.js" },
      { icon: <SiExpress />, name: "Express" },
    ],
  },
  {
    label: "Database",
    icon: <SiMongodb className="icon-md" />,
    skills: [
      { icon: <SiMysql />, name: "MySQL" },
      { icon: <SiMongodb />, name: "MongoDB" },
      { icon: <SiSqlite />, name: "SQLite" },
    ],
  },
  {
    label: "Tools & DevOps",
    icon: <FaDocker className="icon-md" />,
    skills: [
      { icon: <FaDocker />, name: "Docker" },
      { icon: <FaGitAlt />, name: "Git" },
      { icon: <FaLinux />, name: "Linux" },
      { icon: <SiNetlify />, name: "Netlify" },
    ],
  },
];

const Experiences = [
  {
    Jobrole: "Social Media Executive",
    Company: "Dilan Jewels",
    Duration: "Apr 2024 – Apr 2025",
    Location: "Noida, India",
    Description:
      "Managed and optimized brand presence on Instagram and Facebook by creating, scheduling, and analyzing content. Used engagement metrics and basic analytics to improve reach, audience interaction, and understand user behavior and digital trends.",
  },
];

const Skill = ({ icon, name }) => (
  <div className="flex items-center gap-2 px-3 py-2 bg-bg-elevated border border-border rounded-lg hover:border-border-hover hover:bg-card-hover transition-all duration-200 cursor-default group">
    <span className="text-lg text-fg-muted group-hover:text-fg transition-colors">{icon}</span>
    <span className="text-sm text-fg font-medium mono">{name}</span>
  </div>
);

function About() {
  return (
    <section id="about" className="relative w-full bg-bg text-fg overflow-hidden bg-texture py-20 lg:py-32">
      {/* Single subtle accent orb */}
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(251,191,36,0.04) 0%, transparent 70%)" }}
      />

      <div className="relative container">

        {/* ── Page Title ── */}
        <div className="mb-16 text-center animate-fade-up">
          <p className="text-caption text-accent mb-3">About Me</p>
          <h1 className="text-h1 text-fg mb-4">Skills &amp; Experience</h1>
          <p className="text-body text-fg-muted max-w-xl mx-auto">
            A quick snapshot of my technical toolkit and professional journey so far.
          </p>
        </div>

        {/* ── Skills ── */}
        <div className="mb-20 animate-fade-up delay-1">
          <div className="flex items-center gap-3 mb-10">
            <span className="w-10 h-10 rounded-lg bg-accent-dim flex items-center justify-center text-accent">
              <HiChip className="icon-lg" />
            </span>
            <div>
              <p className="text-caption text-fg-subtle">What I Know</p>
              <h2 className="text-h2 text-fg">Technical Skills</h2>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillCategories.map((cat) => (
              <div key={cat.label} className="card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-9 h-9 rounded-md flex items-center justify-center bg-bg-elevated border border-border text-fg-muted">
                    {cat.icon}
                  </span>
                  <h3 className="font-semibold text-sm text-fg">{cat.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <Skill key={s.name} icon={s.icon} name={s.name} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Experience ── */}
        <div className="animate-fade-up delay-2">
          <div className="flex items-center gap-3 mb-10">
            <span className="w-10 h-10 rounded-lg bg-accent-dim flex items-center justify-center text-accent">
              <HiBriefcase className="icon-lg" />
            </span>
            <div>
              <p className="text-caption text-fg-subtle">Career</p>
              <h2 className="text-h2 text-fg">Work Experience</h2>
            </div>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-accent/30 via-border to-transparent" />

            <div className="space-y-8 pl-12">
              {Experiences.map((exp, index) => (
                <div key={index} className="relative group">
                  {/* Dot */}
                  <div className="absolute -left-[2.2rem] top-6 w-3 h-3 rounded-full bg-accent border-2 border-bg shadow-lg shadow-accent/20 group-hover:scale-125 transition-transform" />

                  <div className="card p-6">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="text-base font-semibold text-fg">{exp.Jobrole}</h3>
                        <p className="text-accent text-sm font-medium mono">{exp.Company}</p>
                      </div>
                      <div className="text-right text-xs text-fg-subtle space-y-0.5">
                        <p className="text-fg-muted font-medium mono">{exp.Duration}</p>
                        <p className="flex items-center justify-end gap-1">
                          <MdLocationOn className="icon-sm text-fg-subtle" />
                          <span className="mono">{exp.Location}</span>
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2 mt-4">
                      {exp.Description.split(". ")
                        .filter(Boolean)
                        .map((point, i) => (
                          <li key={i} className="flex gap-2 text-sm text-fg-muted leading-relaxed">
                            <span className="text-accent mt-0.5 flex-shrink-0 mono">▸</span>
                            <span>{point.replace(/\.$/, "")}.</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;