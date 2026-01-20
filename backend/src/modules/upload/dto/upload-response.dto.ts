import { StorageType } from '../../claims/enums';

export class UploadedFileDto {
  id: string;
  fileName: string;
  originalName: string;
  mimeType: string;
  size: number;
  storageType: StorageType;
}

export class UploadResponseDto {
  success: boolean;
  files: UploadedFileDto[];
}
