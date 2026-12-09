import { useMutation, useQuery } from "@tanstack/react-query";
import { getAllProjectsAction } from "@/modules/projects/actions/getAllProjects.action";
import type { Project } from "@/modules/projects/interfaces/project.entity";
import { searchProjectsAction, type SearchProjectsFilters } from "../actions/search-projects.action";
import { createProjectAction } from "@/modules/projects/actions/create-project.action";
import { deleteProjectAction } from "@/modules/projects/actions/delete-project.action";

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

  const createProjectMutation = useMutation({
    mutationFn: createProjectAction,
    onSuccess: () => {
      getProjectsQuery.refetch();
      searchProjectsQuery.refetch();
    },
  });

  const deleteProjectMutation = useMutation({
    mutationFn: deleteProjectAction,
    onSuccess: () => {
      getProjectsQuery.refetch();
      searchProjectsQuery.refetch();
    },
  });

  return {
    getProjectsQuery,
    searchProjectsQuery,
    createProjectMutation,
    deleteProjectMutation
  }
}
