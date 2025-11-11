import Link from "next/link";
import Image from "next/image";
import { Project } from "@/lib/projectsData";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`} className="group">
      <div className="bg-earth-darkest rounded-lg overflow-hidden border border-earth-darkGreen hover:border-earth-sage transition-all duration-300 hover:shadow-xl hover:shadow-earth-sage/30 h-full flex flex-col">
        <div className="relative aspect-video overflow-hidden bg-earth-darkGreen">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-6 flex-1 flex flex-col">
          <h3 className="text-xl font-bold mb-2 group-hover:text-earth-sage transition">
            {project.title}
          </h3>
          <p className="text-earth-cream/70 text-sm flex-1">
            {project.shortDescription}
          </p>
          <div className="mt-4 text-earth-sage text-sm font-medium">
            View Project →
          </div>
        </div>
      </div>
    </Link>
  );
}
