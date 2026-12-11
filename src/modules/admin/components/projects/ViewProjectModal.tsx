import { useSearchParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/libraries/neo_brutalist/components/ui";
import { DialogDescription } from "@radix-ui/react-dialog";
import { useModalContainer } from "@/modules/shared/hooks/useModalContainer";
import { useProjects } from "@/modules/projects/hooks/use-projects";
import { Tag } from "@/modules/shared/components/Tag";
import { Gallery } from "@/modules/shared/components/Gallery";
import { capitalizeFirst } from "@/modules/shared/utils/setText";
import { openLink } from "@/modules/shared/utils/openLink";

export const ViewProjectModal = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("view");

  if (!id) return null;

  return <ViewProjectModalContent id={id} />;
};

const ViewProjectModalContent = ({ id }: { id: string }) => {
  const { isVisible, onCloseModal } = useModalContainer("view");
  const { searchProjectsQuery } = useProjects({ id });
  const project = searchProjectsQuery.data?.[0] ?? null;

  return (
    <Dialog
      open={isVisible}
      onOpenChange={onCloseModal}
    >
      <DialogContent className="sm:max-w-5xl">
        <DialogTitle className="sr-only">{project?.name ?? "Project"}</DialogTitle>
        <DialogDescription className="sr-only">Project details</DialogDescription>

        {
          !project
            ? <p>{searchProjectsQuery.isLoading ? "Loading..." : "Project not found"}</p>
            : (
              <div className="flex flex-col gap-6 max-h-[80vh] overflow-y-auto">

                {/* HEADER: cover + datos */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  <img
                    src={project.cover}
                    alt={project.name}
                    className="w-full max-h-75 object-contain "
                  />

                  <div className="flex flex-col gap-3">
                    <h3 className="text-2xl font-heading">{project.name}</h3>

                    <span className="text-sm opacity-70">
                      {capitalizeFirst(project.appType)}
                    </span>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(t => <Tag key={t.id} nameTech={t.name} />)}
                    </div>

                    <div className="flex flex-col gap-3 mt-2">
                      <Button onClick={() => openLink(project.urlPreview)}>
                        <FontAwesomeIcon icon={faEye} /> View project
                      </Button>

                      {project.urlRepositorio && (
                        <Button
                          variant="neutral"
                          onClick={() => openLink(project.urlRepositorio)}
                        >
                          <FontAwesomeIcon icon={faGithub} /> View Repository
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                {/* DESCRIPCIÓN */}
                <div className="border-t-2 border-border pt-4">
                  <h5 className="mb-2 text-lg font-heading">Description:</h5>
                  <div className="prose prose-invert max-w-none">
                    <ReactMarkdown>{project.description}</ReactMarkdown>
                  </div>
                </div>

                {/* GALERÍA */}
                {project.galleryItems.length > 0 && (
                  <div className="border-t-2 border-border pt-4">
                    <h5 className="mb-3 text-lg font-heading">Screenshots:</h5>
                    <Gallery images={project.galleryItems.map(g => g.url)} />
                  </div>
                )}

              </div>
            )
        }
      </DialogContent>
    </Dialog>
  );
};
