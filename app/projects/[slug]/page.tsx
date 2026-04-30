import ProjectDetail from "@/components/ProjectDetail";
import { projects } from "@/components/site-data";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => item.slug === params.slug) ?? projects[0];
  return <ProjectDetail project={project} />;
}
