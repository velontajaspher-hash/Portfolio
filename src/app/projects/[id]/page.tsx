import { projects } from "@/data/site-data";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/portfolio/ProjectDetail";

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const projectData = projects.find((p) => p.id === id);

  if (!projectData) {
    notFound();
  }

  // Omit the icon component function to avoid serialization errors in Client Components
  const { icon, ...project } = projectData;

  return <ProjectDetail project={project as any} />;
}
