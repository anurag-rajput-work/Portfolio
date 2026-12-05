import React from 'react';
import ModernCard from './Card';
import projects from '../Data/Projects';
import { HiCode } from 'react-icons/hi';

function Project() {
  return (
    <section id="projects" className="relative w-full bg-bg overflow-hidden bg-texture py-20 lg:py-32">
      {/* Single subtle accent orb */}
      <div
        className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.04) 0%, transparent 65%)' }}
      />

      <div className="relative z-10 container">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-accent/30 bg-accent-dim text-accent text-xs font-medium mono">
            <HiCode className="icon-sm" />
            My Work
          </div>

          <h1 className="text-h1 text-fg mb-4">
            Things I{' '}
            <span className="text-accent">Built</span>
          </h1>

          <p className="text-body text-fg-muted max-w-lg mx-auto">
            A curated selection of projects showcasing my skills across frontend, backend, and
            full-stack development.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ModernCard key={index} project={project} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 animate-fade-up">
          <p className="text-body-sm text-fg-subtle mb-4">Want to see more?</p>
          <a
            href="https://github.com/anurag-rajput-work"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex"
          >
            View all on GitHub
          </a>
        </div>

      </div>
    </section>
  );
}

export default Project;