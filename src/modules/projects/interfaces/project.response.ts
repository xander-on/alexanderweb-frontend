export interface ProjectTagResponse {
  id   : string;
  name : string;
}

export interface ProjectResponse {
  id          : string;
  slug        : string;
  name        : string;
  description : string;
  appType     : string;
  urlPreview ?: string | null;
  cover       : string;
  gallery     : string[];
  isActive    : boolean;
  tags        : ProjectTagResponse[];
}
