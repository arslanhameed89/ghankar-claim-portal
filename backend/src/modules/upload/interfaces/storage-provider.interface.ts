export interface StorageResult {
  fileName: string;
  storagePath: string;
  size: number;
  mimeType: string;
}

export interface StorageProvider {
  upload(
    file: Express.Multer.File,
    claimId: string,
  ): Promise<StorageResult>;

  getUrl(storagePath: string): string;

  delete(storagePath: string): Promise<void>;
}

export const STORAGE_PROVIDER = 'STORAGE_PROVIDER';
