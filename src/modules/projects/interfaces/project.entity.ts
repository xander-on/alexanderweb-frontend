export interface ProjectTag {
  id   : string;
  name : string;
}

export interface ProjectGalleryItem {
  id  : string;
  url : string;
}

export interface Project {
  id              : string;
  slug            : string;
  name            : string;
  description     : string;
  appType         : string;
  tags            : ProjectTag[];
  cover           : string;
  galleryItems    : ProjectGalleryItem[];
  isActive        : boolean;
  urlRepositorio ?: string;
  urlPreview     ?: string;
}
