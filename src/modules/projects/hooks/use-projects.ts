import { useQuery } from "@tanstack/react-query";
import { getAllProjectsAction } from "@/modules/projects/actions/getAllProjects.action";
import type { Project } from "@/modules/projects/interfaces/project.entity";
import { searchProjectsAction, type SearchProjectsFilters } from "../actions/search-projects.action";

const staleTime = 100 * 60 * 5;

export const useProjects = (filters:SearchProjectsFilters = {}) => {

  const getProjectsQuery = useQuery<Project[]>({
    queryKey: ['all-projects'],
    queryFn: getAllProjectsAction,
    staleTime,
  });

  const searchProjectsQuery = useQuery({
    queryKey: ['search-projects', filters],
    queryFn: () => searchProjectsAction(filters),
    staleTime,
  });

  return {
    getProjectsQuery,
    searchProjectsQuery
  }
}
