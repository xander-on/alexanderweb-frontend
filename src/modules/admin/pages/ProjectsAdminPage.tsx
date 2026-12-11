import { useSearchParams } from "react-router-dom";
import { Plus, Eye, Pencil, Trash2 } from "lucide-react";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/libraries/neo_brutalist/components/ui";
import { useProjects } from "@/modules/projects/hooks/use-projects";
import { Tag } from "@/modules/shared/components/Tag";
import { BackToMenu } from "@/modules/admin/components/BackToMenu";
import { ViewProjectModal } from "@/modules/admin/components/projects/ViewProjectModal";
import { CreateProjectModal } from "@/modules/admin/components/projects/CreateProjectModal";
import { DeleteProjectModal } from "@/modules/admin/components/projects/DeleteProjectModal";
import { UpdateProjectModal } from "@/modules/admin/components/projects/UpdateProjectModal";

export const ProjectsAdminPage = () => {

  const [, setSearchParams] = useSearchParams();
  const { getProjectsQuery } = useProjects();
  const projects = getProjectsQuery.data ?? [];

  return (
    <div className="p-4">
      <BackToMenu />
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-3xl font-bold">PROJECTS</h3>
        <Button type="button" onClick={() => setSearchParams({ create: "1" })}>
          <Plus />
          Crear
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="bg-[#1f1f1f] text-main [&_th]:text-main">
            <TableHead>Name</TableHead>
            <TableHead>Tags</TableHead>
            <TableHead>Active</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {
            projects.map((p) => (
              <TableRow key={p.id} className="bg-[rgb(170,230,200)] text-main-foreground dark:bg-transparent dark:text-foreground">
                <TableCell className="font-base">
                  <div className="font-heading font-bold">{p.name}</div>
                  <div className="text-xs opacity-80">{p.slug}</div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {
                      p.tags.map(t =>
                        <Tag
                          key={t.id}
                          nameTech={t.name}
                        />
                      )
                    }
                  </div>
                </TableCell>
                <TableCell>{p.isActive ? "True" : "False"}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      type="button"
                      size="icon"
                      variant="neutral"
                      className="bg-blue-500 text-black"
                      onClick={() => setSearchParams({ view: p.id })}
                    >
                      <Eye />
                    </Button>
                    <Button
                      type="button"
                      size="icon"
                      variant="neutral"
                      className="bg-yellow-500 text-black"
                      onClick={() => setSearchParams({ update: p.id })}
                    >
                      <Pencil />
                    </Button>
                    <Button
                      type="button"
                      size="icon"
                      variant="neutral"
                      className="bg-red-500 text-black"
                      onClick={() => setSearchParams({ delete: p.id })}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          }
        </TableBody>
      </Table>

      <ViewProjectModal />
      <CreateProjectModal />
      <DeleteProjectModal />
      <UpdateProjectModal />
    </div>
  )
}
