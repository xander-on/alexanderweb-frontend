import { ProjectCard }         from "@/modules/projects/components/ProjectCard";
import { ProjectCardSkeleton } from "@/modules/projects/components/ProjectCardSkeleton";
import { useProjects } from "../hooks/use-projects";

export const ProjectsPage = () => {
  const { searchProjectsQuery } = useProjects();

  const projects = searchProjectsQuery.data;
  const loading  = searchProjectsQuery.isLoading;

  console.log(projects)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

      <aside className="lg:col-span-2">
      </aside>

      <section className="lg:col-span-10">

        <h3 className="my-4 text-center text-xl font-heading">
          Projects
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

          { loading && <ProjectCardSkeleton repeat={6} />}

          {
            projects?.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
              />
            ))
          }

        </div>
      </section>

    </div>
  );
};
