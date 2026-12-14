import { useEffect, useMemo, useState } from "react";
import RecentProjects from "../../../hero/presentation/components/RecentProjects";
import ProjectDetailFeature from "./detail";
import type { DetailedProject } from "../../types/project-detail.interface";
import { PROJECTS_DETAIL_DATA } from "../../../../constants/projects/projects-detail";
import ProfileCard from "../../../../components/profile_card";

interface ProjectsPageFeatureProps {
  initialProjectId?: string;
  onNavigate?: (section: string) => void;
}

export default function ProjectsPageFeature({ initialProjectId, onNavigate }: ProjectsPageFeatureProps) {
  const [selectedProject, setSelectedProject] = useState<DetailedProject | null>(null);

  const handleProjectClick = (id: string) => {
    const project = PROJECTS_DETAIL_DATA.find(p => p.id === id);
    if (project) {
      setSelectedProject(project);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      }
    }
  };

  const handleBack = () => {
    setSelectedProject(null);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  };

  useEffect(() => {
    if (initialProjectId && !selectedProject) {
      handleProjectClick(initialProjectId);
    }
  }, [initialProjectId]);

  const content = useMemo(() => {
    if (selectedProject) {
      return <ProjectDetailFeature project={selectedProject} onBack={handleBack} />;
    }
    return <RecentProjects onProjectClick={handleProjectClick} />;
  }, [selectedProject]);

  return (
    <div>
      {/* Match Hero's mobile spacing and profile card */}
      <div className="mb-6 md:hidden">
        <ProfileCard onNavigate={onNavigate} />
      </div>
      {content}
    </div>
  );
}
