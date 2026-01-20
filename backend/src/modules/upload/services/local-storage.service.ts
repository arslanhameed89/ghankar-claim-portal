import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { StorageProvider, StorageResult } from '../interfaces';

@Injectable()
export class LocalStorageService implements StorageProvider {
  private readonly logger = new Logger(LocalStorageService.name);
  private readonly uploadDir: string;

  constructor(private readonly configService: ConfigService) {
    this.uploadDir = this.configService.get<string>('UPLOAD_DIR') || './uploads';
    this.ensureUploadDir();
  }

  private ensureUploadDir(): void {
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async upload(
    file: Express.Multer.File,
    claimId: string,
  ): Promise<StorageResult> {
    const claimDir = path.join(this.uploadDir, 'claims', claimId);

    if (!fs.existsSync(claimDir)) {
      fs.mkdirSync(claimDir, { recursive: true });
    }

    const fileExtension = path.extname(file.originalname);
    const fileName = `${uuidv4()}${fileExtension}`;
    const filePath = path.join(claimDir, fileName);
    const storagePath = `claims/${claimId}/${fileName}`;

    await fs.promises.writeFile(filePath, file.buffer);

    this.logger.log(`File uploaded locally: ${storagePath}`);

    return {
      fileName,
      storagePath,
      size: file.size,
      mimeType: file.mimetype,
    };
  }

  getUrl(storagePath: string): string {
    return `${this.uploadDir}/${storagePath}`;
  }

  async delete(storagePath: string): Promise<void> {
    const filePath = path.join(this.uploadDir, storagePath);

    if (fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath);
      this.logger.log(`File deleted locally: ${storagePath}`);
    }
  }
}
