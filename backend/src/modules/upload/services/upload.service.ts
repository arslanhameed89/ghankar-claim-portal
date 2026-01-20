import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Document } from '../../claims/entities';
import { StorageType } from '../../claims/enums';
import { StorageProvider, UploadResult, UploadedFile } from '../interfaces';
import { LocalStorageService } from './local-storage.service';
import { S3StorageService } from './s3-storage.service';

const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

@Injectable()
export class UploadService {
  private readonly logger = new Logger(UploadService.name);
  private readonly storageProvider: StorageProvider;
  private readonly storageType: StorageType;

  constructor(
    private readonly configService: ConfigService,
    private readonly localStorageService: LocalStorageService,
    private readonly s3StorageService: S3StorageService,
    @InjectRepository(Document)
    private readonly documentRepository: Repository<Document>,
  ) {
    const provider = this.configService.get<string>('STORAGE_PROVIDER') || 'local';

    if (provider === 's3' && this.isS3Configured()) {
      this.storageProvider = this.s3StorageService;
      this.storageType = StorageType.S3;
      this.logger.log('Using S3 storage provider');
    } else {
      this.storageProvider = this.localStorageService;
      this.storageType = StorageType.LOCAL;
      this.logger.log('Using local storage provider');
    }
  }

  private isS3Configured(): boolean {
    const accessKeyId = this.configService.get<string>('AWS_ACCESS_KEY_ID');
    const secretAccessKey = this.configService.get<string>('AWS_SECRET_ACCESS_KEY');
    const bucket = this.configService.get<string>('AWS_S3_BUCKET');

    return !!(accessKeyId && secretAccessKey && bucket);
  }

  validateFile(file: Express.Multer.File): void {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      throw new BadRequestException(
        `Invalid file type: ${file.mimetype}. Allowed types: PDF, DOC, DOCX`,
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      throw new BadRequestException(
        `File size exceeds limit. Maximum allowed: 10MB`,
      );
    }
  }

  async uploadFiles(
    files: Express.Multer.File[],
    claimId: string,
  ): Promise<UploadResult> {
    const uploadedFiles: UploadedFile[] = [];

    for (const file of files) {
      this.validateFile(file);

      try {
        const result = await this.storageProvider.upload(file, claimId);

        const document = this.documentRepository.create({
          claimId,
          fileName: result.fileName,
          originalName: file.originalname,
          mimeType: result.mimeType,
          size: result.size,
          storageType: this.storageType,
          storagePath: result.storagePath,
        });

        const savedDocument = await this.documentRepository.save(document);

        uploadedFiles.push({
          id: savedDocument.id,
          fileName: savedDocument.fileName,
          originalName: savedDocument.originalName,
          mimeType: savedDocument.mimeType,
          size: savedDocument.size,
          storageType: savedDocument.storageType,
        });

        this.logger.log(
          `File uploaded successfully: ${savedDocument.originalName}`,
        );
      } catch (error) {
        this.logger.error(`Failed to upload file: ${file.originalname}`, error);

        if (this.storageType === StorageType.S3) {
          this.logger.warn('S3 upload failed, falling back to local storage');
          return this.uploadFilesWithFallback(files, claimId);
        }

        throw error;
      }
    }

    return {
      success: true,
      files: uploadedFiles,
    };
  }

  private async uploadFilesWithFallback(
    files: Express.Multer.File[],
    claimId: string,
  ): Promise<UploadResult> {
    const uploadedFiles: UploadedFile[] = [];

    for (const file of files) {
      const result = await this.localStorageService.upload(file, claimId);

      const document = this.documentRepository.create({
        claimId,
        fileName: result.fileName,
        originalName: file.originalname,
        mimeType: result.mimeType,
        size: result.size,
        storageType: StorageType.LOCAL,
        storagePath: result.storagePath,
      });

      const savedDocument = await this.documentRepository.save(document);

      uploadedFiles.push({
        id: savedDocument.id,
        fileName: savedDocument.fileName,
        originalName: savedDocument.originalName,
        mimeType: savedDocument.mimeType,
        size: savedDocument.size,
        storageType: savedDocument.storageType,
      });
    }

    return {
      success: true,
      files: uploadedFiles,
    };
  }

  async getDocumentsByClaimId(claimId: string): Promise<Document[]> {
    return this.documentRepository.find({
      where: { claimId },
    });
  }
}
