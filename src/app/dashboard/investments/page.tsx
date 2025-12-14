import { ProjectCard } from "@/components/investments/project-card";
import { investmentProjects } from "@/lib/placeholder-data";

export default function InvestmentsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {investmentProjects.sort((a, b) => a.title.localeCompare(b.title)).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
