import ProjectsPageFeature from "../../features/projects/presentation/views";

interface ProjectsPageProps {
  initialProjectId?: string;
  onNavigate?: (section: string) => void;
  onClearInitialProject?: () => void;
}

export default function ProjectsPage({ initialProjectId, onNavigate, onClearInitialProject }: ProjectsPageProps) {
  return (
    <div>
      <ProjectsPageFeature
        initialProjectId={initialProjectId}
        onNavigate={onNavigate}
        onClearInitialProject={onClearInitialProject}
      />
    </div>
  );
}
