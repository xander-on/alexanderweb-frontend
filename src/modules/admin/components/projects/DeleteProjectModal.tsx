import { useSearchParams } from "react-router-dom";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/libraries/neo_brutalist/components/ui";
import { useProjects } from "@/modules/projects/hooks/use-projects";
import { toast } from "sonner";


export const DeleteProjectModal = () => {

  const { getProjectsQuery, deleteProjectMutation } = useProjects();
  const projects = getProjectsQuery.data ?? [];

  const [searchParams, setSearchParams] = useSearchParams();
  const deleteId = searchParams.get("delete");
  const open = !!deleteId;

  const project = projects.find(p => p.id === deleteId);
  const isPending = deleteProjectMutation.isPending;

  const onClose = () => {
    if (isPending) return;
    const next = new URLSearchParams(searchParams);
    next.delete("delete");
    setSearchParams(next);
  };

  const onDelete = () => {
    if (!deleteId) return;

    deleteProjectMutation.mutate(
      deleteId,
      {
        onSuccess: () => {
          onClose();
          toast.success("Project eliminado correctamente");
        },
        onError: () => toast.error("Error al eliminar el project")
      }
    );
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onClose}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Project</DialogTitle>
          <DialogDescription className="sr-only">
            Confirm deletion of the project
          </DialogDescription>
        </DialogHeader>

        {
          project
            ? <p>
                ¿Seguro que deseas eliminar el project{" "}
                <span className="font-bold">{project.name}</span>?
              </p>
            : <p>Project not found</p>
        }

        <DialogFooter className="mt-6 flex justify-end gap-2">
          <Button
            variant="neutral"
            onClick={onClose}
            disabled={isPending}
          >
            Cancel
          </Button>

          {project && (
            <Button
              className="bg-red-500 text-black"
              onClick={onDelete}
              disabled={isPending}
            >
              Delete
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
