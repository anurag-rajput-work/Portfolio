import React from 'react';
import Typewriter from 'typewriter-effect';
import { FaGithub, FaArrowRight } from 'react-icons/fa';

function Home() {
  return (
    <section id="home" className="relative flex items-center justify-center bg-texture overflow-hidden py-20 lg:py-32">
      {/* Subtle accent glow - ONE bright element */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.06) 0%, transparent 70%)' }}
      />

      {/* Content */}
      <div className="relative z-10 container text-center pt-16 lg:pt-8">

        {/* Badge - single accent color */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-xs font-medium border border-accent/30 bg-accent-dim text-accent animate-fade-up">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-subtle" />
          Available for work
        </div>

        {/* Main Heading */}
        <h1 className="text-display text-fg mb-6 animate-fade-up delay-1">
          Hi, I{' '}
          <span className="relative inline-block">
            <span className="text-accent">Anurag</span>
            {/* Subtle underline */}
            <span
              className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-accent/40"
            />
          </span>
        </h1>

        {/* Typewriter */}
        <div className="text-h3 font-medium mb-8 h-10 animate-fade-up delay-2 text-fg-muted">
          <span className="text-fg">
            <Typewriter
              options={{
                strings: [
                  'Full-Stack Developer.',
                  'Python Enthusiast.',
                  'Problem Solver.',
                  'Lifelong Learner.',
                ],
                autoStart: true,
                loop: true,
                deleteSpeed: 40,
                delay: 60,
              }}
            />
          </span>
        </div>

        {/* Description */}
        <p className="text-body text-fg-muted max-w-2xl mx-auto mb-4 animate-fade-up delay-3">
          BCA student at IGNOU building{' '}
          <span className="text-fg font-medium">scalable, user-centric</span> web applications.
          I specialize in <span className="text-fg font-medium mono">Python &amp; Django</span> for backend
          and <span className="text-fg font-medium mono">React</span> for frontends.
        </p>
        <p className="text-body-sm text-fg-subtle max-w-xl mx-auto mb-12 animate-fade-up delay-4">
          Currently seeking internship or entry-level Software Engineering roles where I can contribute,
          collaborate, and grow rapidly.
        </p>

        {/* CTA Grid */}
        <div className="flex flex-wrap gap-3 justify-center mb-16 animate-fade-up delay-5">
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            View My Projects
            <FaArrowRight className="icon-sm" />
          </button>

          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary"
          >
            About Me
          </button>

          <a
            href="https://github.com/anurag-rajput-work"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
            aria-label="GitHub Profile"
          >
            <FaGithub className="icon-sm" />
          </a>
        </div>

        {/* Stats - clean, mono numbers */}
        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto animate-fade-up delay-6">
          {[
            { value: '2+', label: 'Projects Built' },
            { value: '5+', label: 'Technologies' },
            { value: '2+', label: 'Years Coding' },
          ].map((stat) => (
            <div key={stat.label} className="card p-4 text-center">
              <div className="text-h2 font-bold text-accent mono">{stat.value}</div>
              <div className="text-caption text-fg-subtle mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator - subtle */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-fg-subtle animate-fade-in delay-6">
        <div className="w-5 h-9 rounded-full border border-border flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-fg-subtle animate-pulse-subtle" />
        </div>
        <span className="text-caption mono">Scroll</span>
      </div>
    </section>
  );
}

export default Home;