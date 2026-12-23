import { useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { CertificationsModal } from './components/sections/CertificationsModal';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { portfolioData } from './data/portfolioData';
import { useScrollSpy } from './hooks/useScrollSpy';
import { scrollToSection } from './utils/scrollToSection';

const SECTION_IDS = ['about', 'skills', 'experience', 'projects', 'education', 'contact'];

export default function App() {
  const activeSection = useScrollSpy(SECTION_IDS);
  const [certsOpen, setCertsOpen] = useState(false);

  return (
    <div className="app-backdrop">
      <div className="bg-grid-overlay" aria-hidden="true" />
      <div className="bg-ambient-glow" aria-hidden="true" />

      <div className="app-content">
        <button
          type="button"
          className="skip-link"
          onClick={() => scrollToSection('main-content')}
        >
          Skip to main content
        </button>

        <Navbar
          owner={portfolioData.owner}
          activeSection={activeSection}
          onOpenCertifications={() => setCertsOpen(true)}
        />

        <main id="main-content">
          <HeroSection owner={portfolioData.owner} />

          <SkillsSection skillGroups={portfolioData.skillGroups} />

          <ExperienceSection experience={portfolioData.experience} />

          <ProjectsSection
            categories={portfolioData.projectCategories}
            projects={portfolioData.projects}
          />

          <EducationSection education={portfolioData.education} />

          <ContactSection owner={portfolioData.owner} />
        </main>

        <Footer owner={portfolioData.owner} />

        <CertificationsModal
          isOpen={certsOpen}
          onClose={() => setCertsOpen(false)}
          certifications={portfolioData.certifications}
        />
      </div>
    </div>
  );
}
