import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS } from "@/constants";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center py-10 sm:py-14 md:py-18 lg:py-22 xl:py-26 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 w-full scroll-mt-20 md:scroll-mt-24"
    >
      <div className="max-w-[1200px] mx-auto w-full flex flex-col items-center">
      <h1 className="text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.5rem] xl:text-[4rem] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-4 sm:mb-5 md:mb-6 lg:mb-8 xl:mb-10 text-center">
        My Projects
      </h1>
      <div className="h-full w-full flex flex-col gap-8 sm:gap-10 md:gap-12 lg:gap-16">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.title}
            src={project.image}
            title={project.title}
            description={project.description}
            link={project.link}
            className={`w-full ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
          />
        ))}
      </div>
      </div>
    </section>
  );
};
