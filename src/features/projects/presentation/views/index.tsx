import { useEffect, useMemo, useState } from "react";
import RecentProjects from "../../../hero/presentation/components/RecentProjects";
import ProjectDetailFeature from "./detail";
import type { DetailedProject } from "../../types/project-detail.interface";
import { PROJECTS_DETAIL_DATA } from "../../../../constants/projects/projects-detail";

interface ProjectsPageFeatureProps {
  initialProjectId?: string;
  onNavigate?: (section: string) => void;
  onClearInitialProject?: () => void;
}

export default function ProjectsPageFeature({
  initialProjectId,
  onClearInitialProject,
}: ProjectsPageFeatureProps) {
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
    onClearInitialProject?.();
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  };

  useEffect(() => {
    if (initialProjectId) {
      const project = PROJECTS_DETAIL_DATA.find(p => p.id === initialProjectId);
      if (project) {
        setSelectedProject(project);
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        }
      }
      onClearInitialProject?.();
    }
  }, [initialProjectId, onClearInitialProject]);

  const content = useMemo(() => {
    if (selectedProject) {
      return <ProjectDetailFeature project={selectedProject} onBack={handleBack} />;
    }
    return <RecentProjects onProjectClick={handleProjectClick} />;
  }, [selectedProject]);

  return (
    <div>
      {content}
    </div>
  );
}
