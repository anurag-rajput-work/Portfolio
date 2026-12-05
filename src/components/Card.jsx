import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { HiTag } from 'react-icons/hi';

function ModernCard({ project }) {
  const [hovered, setHovered] = useState(false);

  // Parse comma-separated technologies into an array
  const techList = project.technologies
    ? project.technologies.split(',').map((t) => t.trim())
    : [];

  return (
    <div
      className={`card relative group overflow-hidden transition-all duration-300 ${
        hovered ? '-translate-y-1' : ''
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Subtle glow overlay on hover - only accent color */}
      <div
        className={`absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent
                    transition-opacity duration-300 pointer-events-none
                    ${hovered ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={project.projectIMG}
          alt={project.title}
          className={`h-full w-full object-cover transition-transform duration-500 ${hovered ? 'scale-102' : 'scale-100'}`}
        />
        {/* Image gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />

        {/* Tech tag on image */}
        {techList.length > 0 && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs
                          bg-bg/80 backdrop-blur-md border border-border text-fg-muted">
            <HiTag className="icon-sm text-accent" />
            <span className="mono">{techList[0]}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative p-6 space-y-4">
        {/* Title */}
        <h2 className="text-base font-semibold text-fg leading-snug">{project.title}</h2>

        {/* Description */}
        <p className="text-body-sm text-fg-muted leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Tech stack pills */}
        <div className="flex flex-wrap gap-1.5">
          {techList.map((tech) => (
            <span
              key={tech}
              className="tag mono"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={() => window.open(project.ProjectLink, '_blank')}
            className="btn-primary flex-1 justify-center"
          >
            <FaGithub className="icon-sm" />
            View on GitHub
          </button>

          {project.liveLink && (
            <button
              onClick={() => window.open(project.liveLink, '_blank')}
              className="btn-secondary"
            >
              <FaExternalLinkAlt className="icon-sm" />
              Live
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ModernCard;