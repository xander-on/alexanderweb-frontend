export interface ProjectTagResponse {
  id   : string;
  name : string;
}

export interface ProjectGalleryResponse {
  id       : string;
  url      : string;
  publicId?: string | null;
}

export interface ProjectResponse {
  id          : string;
  slug        : string;
  name        : string;
  description : string;
  appType     : string;
  urlPreview ?: string | null;
  cover       : string;
  gallery     : ProjectGalleryResponse[];
  isActive    : boolean;
  tags        : ProjectTagResponse[];
}
