import { useState, useEffect, useRef } from 'react';
import './App.css';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Project from './components/Project';

const sections = [
  { id: 'home', label: 'Home', component: Home },
  { id: 'about', label: 'About', component: About },
  { id: 'projects', label: 'Projects', component: Project },
];

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const sectionRefs = useRef({});

  // Smooth scroll to section
  const scrollToSection = (id) => {
    const element = sectionRefs.current[id];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Detect active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0.1,
      }
    );

    sections.forEach((section) => {
      const el = sectionRefs.current[section.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header
        activeSection={activeSection}
        onNavigate={scrollToSection}
        sections={sections.map((s) => ({ id: s.id, label: s.label }))}
      />
      <main className="relative">
        {sections.map((section) => (
          <div
            key={section.id}
            ref={(el) => (sectionRefs.current[section.id] = el)}
            id={section.id}
          >
            <section.component />
          </div>
        ))}
      </main>
    </>
  );
}

export default App;