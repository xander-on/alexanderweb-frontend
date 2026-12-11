import { useMutation, useQuery } from "@tanstack/react-query";
import { searchProjectsAction, type SearchProjectsFilters } from "../actions/search-projects.action";
import { createProjectAction } from "@/modules/projects/actions/create-project.action";
import { deleteProjectAction } from "@/modules/projects/actions/delete-project.action";
import { updateProjectAction } from "@/modules/projects/actions/update-project.action";
import { getProjectsAction }   from "../actions/get-projects.action";

const staleTime = 100 * 60 * 5;

export const useProjects = (filters:SearchProjectsFilters = {}) => {

  const getProjectsQuery = useQuery({
    queryKey: ['all-projects'],
    queryFn: getProjectsAction,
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

  const updateProjectMutation = useMutation({
    mutationFn: updateProjectAction,
    onSuccess: () => {
      getProjectsQuery.refetch();
      searchProjectsQuery.refetch();
    },
  });

  return {
    getProjectsQuery,
    searchProjectsQuery,
    createProjectMutation,
    deleteProjectMutation,
    updateProjectMutation
  }
}
