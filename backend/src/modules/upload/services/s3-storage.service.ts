import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from '@aws-sdk/client-s3';
import { v4 as uuidv4 } from 'uuid';
import * as path from 'path';
import { StorageProvider, StorageResult } from '../interfaces';

@Injectable()
export class S3StorageService implements StorageProvider {
  private readonly logger = new Logger(S3StorageService.name);
  private readonly s3Client: S3Client;
  private readonly bucket: string;
  private readonly region: string;

  constructor(private readonly configService: ConfigService) {
    this.region = this.configService.get<string>('AWS_REGION') || 'us-east-1';
    this.bucket =
      this.configService.get<string>('AWS_S3_BUCKET') ||
      'ghankar-claims-documents';

    this.s3Client = new S3Client({
      region: this.region,
      credentials: {
        accessKeyId: this.configService.get<string>('AWS_ACCESS_KEY_ID') || '',
        secretAccessKey:
          this.configService.get<string>('AWS_SECRET_ACCESS_KEY') || '',
      },
    });
  }

  async upload(
    file: Express.Multer.File,
    claimId: string,
  ): Promise<StorageResult> {
    const fileExtension = path.extname(file.originalname);
    const fileName = `${uuidv4()}${fileExtension}`;
    const storagePath = `claims/${claimId}/${fileName}`;

    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: storagePath,
      Body: file.buffer,
      ContentType: file.mimetype,
    });

    await this.s3Client.send(command);

    this.logger.log(`File uploaded to S3: ${storagePath}`);

    return {
      fileName,
      storagePath,
      size: file.size,
      mimeType: file.mimetype,
    };
  }

  getUrl(storagePath: string): string {
    return `https://${this.bucket}.s3.${this.region}.amazonaws.com/${storagePath}`;
  }

  async delete(storagePath: string): Promise<void> {
    const command = new DeleteObjectCommand({
      Bucket: this.bucket,
      Key: storagePath,
    });

    await this.s3Client.send(command);
    this.logger.log(`File deleted from S3: ${storagePath}`);
  }
}
