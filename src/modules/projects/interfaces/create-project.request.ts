export interface CreateProjectRequest {
  name        : string;
  description : string;
  appType     : string;
  urlPreview? : string;
  cover       : string;
  gallery?    : string[];
  tagIds?     : string[];
}
