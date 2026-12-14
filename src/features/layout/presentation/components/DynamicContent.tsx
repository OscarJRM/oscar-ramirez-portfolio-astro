import { useState, useEffect, useCallback } from "react";
import Hero_Feature from "../../../hero/presentation/views";
import ContactView from "../../../contact/presentation/views";
import AboutMe from "../../../../components/about";
import Experience_Feature from "../../../experience/presentation/views";
import ExperienceDetailFeature from "../../../experience/presentation/views/detail";
import type { Experience } from "../../../experience/types/experience.interface";
import ProjectsPage from "../../../../components/projects/page";

export interface NavItem {
  id: string;
  label: string;
  component: React.ComponentType;
}

interface DynamicContentProps {
  activeSection: string;
  onNavigate?: (sectionId: string) => void;
}

export default function DynamicContent({ activeSection, onNavigate }: DynamicContentProps) {
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [pendingProjectId, setPendingProjectId] = useState<string | null>(null);

  useEffect(() => {
    if (activeSection !== "projects") {
      setPendingProjectId(null);
    }
    if (activeSection !== "experience") {
      setSelectedExperience(null);
    }
  }, [activeSection]);

  const handleClearInitialProject = useCallback(() => {
    setPendingProjectId(null);
  }, []);

  const handleExperienceSelect = (experience: Experience) => {
    setSelectedExperience(experience);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  };

  const handleBackToExperiences = () => {
    setSelectedExperience(null);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  };

  const renderSection = () => {
    switch (activeSection) {
      case "hero":
        return (
          <Hero_Feature
            onRecentProjectClick={(id) => {
              setPendingProjectId(id);
              onNavigate?.("projects");
            }}
            onNavigate={onNavigate}
          />
        );
      case "about":
        return <AboutMe />;
      case "projects":
        return (
          <ProjectsPage
            initialProjectId={pendingProjectId ?? undefined}
            onNavigate={onNavigate}
            onClearInitialProject={handleClearInitialProject}
          />
        );
      case "experience":
        return selectedExperience ? (
          <ExperienceDetailFeature
            experience={selectedExperience}
            onBack={handleBackToExperiences}
          />
        ) : (
          <Experience_Feature onExperienceSelect={handleExperienceSelect} />
        );
      case "contact":
        return <ContactView />;
      default:
        return (
          <div className="p-8 text-center">
            <h2 className="text-4xl font-bold text-red-500">Section not found</h2>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen pb-33">
      {renderSection()}
    </div>
  );
}
