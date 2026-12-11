import type { ProjectResponse } from "@/modules/projects/interfaces/project.response";
import type { Project } from "@/modules/projects/interfaces/project.entity";



export class ProjectMapper{

  static fromResponseToProject(project:ProjectResponse):Project{
    return {
      id          : project.id,
      slug        : project.slug,
      name        : project.name,
      description : project.description,
      appType     : project.appType,
      urlPreview  : project.urlPreview ?? undefined,
      cover       : project.cover,
      gallery     : project.gallery.map(g => g.url),
      tags        : project.tags.map(t => t.name),
      isActive    : project.isActive
    }
  }
}
