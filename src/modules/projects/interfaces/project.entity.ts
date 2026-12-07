export interface Project {
  id              : string;
  slug            : string;
  name            : string;
  description     : string;
  appType         : string;
  tags            : string[];
  cover           : string;
  gallery         : string[];
  isActive        : boolean;
  urlRepositorio ?: string;
  urlPreview     ?: string;
}
