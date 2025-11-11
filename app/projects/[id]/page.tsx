import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProjectById, projects } from "@/lib/projectsData";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Back Button */}
      <Link
        href="/"
        className="inline-flex items-center text-earth-sage hover:text-earth-green mb-8 transition"
      >
        ← Back to Projects
      </Link>

      {/* Project Header */}
      <div className="mb-12">
        <div className="inline-block px-3 py-1 bg-earth-sage/20 text-earth-sage rounded-full text-sm mb-4">
          {project.category === "contracting" ? "Contracting Work" : "Personal Project"}
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
        <p className="text-xl text-earth-cream/80">{project.shortDescription}</p>
      </div>

      {/* About This Project */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 border-b border-earth-darkGreen pb-2">
          About This Project
        </h2>
        <p className="text-earth-cream/90 leading-relaxed">{project.fullDescription}</p>
      </section>

      {/* My Role */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4 border-b border-earth-darkGreen pb-2">
          My Role
        </h2>
        {project.roleDescription && (
          <p className="text-earth-cream/90 leading-relaxed mb-4">{project.roleDescription}</p>
        )}
        <div className="flex flex-wrap gap-2">
          {project.role.map((role, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-earth-darkest rounded-lg text-earth-cream border border-earth-darkGreen text-sm"
            >
              {role}
            </span>
          ))}
        </div>
      </section>

      {/* Media Section - GIFs */}
      {project.gifs && project.gifs.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 border-b border-earth-darkGreen pb-2">
            Gameplay
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.gifs.map((gif, index) => (
              <div key={index} className="relative aspect-video rounded-lg overflow-hidden bg-earth-darkest">
                <Image
                  src={gif}
                  alt={`${project.title} gameplay ${index + 1}`}
                  fill
                  className="object-contain"
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Media Section - Screenshots */}
      {project.images && project.images.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 border-b border-earth-darkGreen pb-2">
            Screenshots
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.images.map((image, index) => (
              <div
                key={index}
                className="relative aspect-video rounded-lg overflow-hidden bg-earth-darkest hover:scale-105 transition-transform cursor-pointer"
              >
                <Image
                  src={image}
                  alt={`${project.title} screenshot ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Back Button at Bottom */}
      <div className="mt-12 text-center">
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-earth-sage hover:bg-earth-green rounded-lg transition text-earth-darkest font-medium"
        >
          Back to All Projects
        </Link>
      </div>
    </div>
  );
}
