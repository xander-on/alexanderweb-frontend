export interface CreateProjectGalleryItem {
  url       : string;
  publicId ?: string;
}

export interface CreateProjectRequest {
  name          : string;
  description   : string;
  appType       : string;
  urlPreview?   : string;
  cover         : string;
  coverPublicId?: string;
  gallery?      : CreateProjectGalleryItem[];
  tagIds?       : string[];
}
