import { StorageType } from '../../claims/enums';

export interface UploadedFile {
  id: string;
  fileName: string;
  originalName: string;
  mimeType: string;
  size: number;
  storageType: StorageType;
}

export interface UploadResult {
  success: boolean;
  files: UploadedFile[];
}
