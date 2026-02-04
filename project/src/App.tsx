import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectDetail } from './components/ProjectDetail';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'project'>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleNavigate = (section: string) => {
    setCurrentView('home');
    setSelectedProjectId(null);
    setTimeout(() => {
      const element = document.getElementById(section);
      if (element) {
        const offsetTop = element.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  const handleProjectClick = (projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentView('project');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToProjects = () => {
    setCurrentView('home');
    setSelectedProjectId(null);
    setTimeout(() => {
      const projectsElement = document.getElementById('projects');
      if (projectsElement) {
        const offsetTop = projectsElement.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  useEffect(() => {
    if (currentView === 'home') {
      document.title = 'Firas Boukhchim - Portfolio';
    } else if (selectedProjectId) {
      document.title = `Project: ${selectedProjectId} - Firas Boukhchim`;
    }
  }, [currentView, selectedProjectId]);

  return (
    <div className="min-h-screen bg-white">
      <Navigation onNavigate={handleNavigate} />

      {currentView === 'home' ? (
        <>
          <Hero onNavigate={handleNavigate} />
          <About />
          <Skills />
          <Projects onProjectClick={handleProjectClick} />
          <Certificates />
          <Contact />
          <Footer />
        </>
      ) : (
        selectedProjectId && (
          <ProjectDetail
            projectId={selectedProjectId}
            onBack={handleBackToProjects}
          />
        )
      )}
    </div>
  );
}

export default App;