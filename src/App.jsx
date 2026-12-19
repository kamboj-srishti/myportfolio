import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ContactSection } from './components/sections/ContactSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { portfolioData } from './data/portfolioData';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';

const SECTION_IDS = ['hero', 'skills', 'projects', 'experience', 'contact'];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useScrollSpy(SECTION_IDS);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        ownerName={portfolioData.owner.name}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <HeroSection
          owner={portfolioData.owner}
          impactMetrics={portfolioData.impactMetrics}
          frontendPillars={portfolioData.frontendPillars}
        />

        <SkillsSection
          categories={portfolioData.skillCategories}
          skills={portfolioData.skills}
        />

        <ProjectsSection
          categories={portfolioData.projectCategories}
          projects={portfolioData.projects}
        />

        <ExperienceSection
          experience={portfolioData.experience}
          education={portfolioData.education}
          certifications={portfolioData.certifications}
        />

        <ContactSection owner={portfolioData.owner} />
      </main>

      <Footer owner={portfolioData.owner} />
    </>
  );
}
