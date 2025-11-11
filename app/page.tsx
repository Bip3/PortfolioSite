import ProjectCard from "@/components/ProjectCard";
import { getProjectsByCategory } from "@/lib/projectsData";

export default function Home() {
  const contractingProjects = getProjectsByCategory("contracting");
  const personalProjects = getProjectsByCategory("personal");

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-earth-sage to-earth-green bg-clip-text text-transparent">
            Natalie King
          </h1>
          <p className="text-xl text-earth-cream/80">Game Development Portfolio</p>
        </div>
      </section>

      {/* About Me Section */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-6 border-b border-earth-darkGreen pb-4">
          About Me
        </h2>
        <div className="space-y-4 text-earth-cream/90 leading-relaxed">
          <p>
            I am Natalie King, a computer science student at Boston University (expected graduation: December 2025).
            I was born in Newport Beach, California, and I moved to Boston for university.
          </p>
          <p>
            Video games have always been an important piece of my life. I first got involved with developing
            videogames during the summer before the 4th grade, learning gamesalad to create my own version of
            space invaders. Since then, I&apos;ve released personal projects as well as being a contracted game
            programmer for small teams.
          </p>
        </div>
      </section>

      {/* Contracting Work Section */}
      <section id="contracting-work" className="mb-20 scroll-mt-20">
        <h2 className="text-3xl font-bold mb-8 border-b border-earth-darkGreen pb-4">
          Contracting Work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contractingProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Personal Projects Section */}
      <section id="personal-projects" className="mb-20 scroll-mt-20">
        <h2 className="text-3xl font-bold mb-8 border-b border-earth-darkGreen pb-4">
          Personal Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {personalProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
