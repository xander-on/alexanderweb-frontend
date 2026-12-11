export interface UpdateProjectGalleryItem {
  id      ?: string;
  url     ?: string;
  publicId?: string;
}

export interface UpdateProjectRequest {
  id           : string;
  name         ?: string;
  description  ?: string;
  appType      ?: string;
  urlPreview   ?: string;
  cover        ?: string;
  coverPublicId?: string;
  gallery      ?: UpdateProjectGalleryItem[];
  tagIds       ?: string[];
  isActive     ?: boolean;
}
