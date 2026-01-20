import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Document } from '../claims/entities';
import { UploadController } from './controllers';
import {
  UploadService,
  LocalStorageService,
  S3StorageService,
} from './services';

@Module({
  imports: [TypeOrmModule.forFeature([Document])],
  controllers: [UploadController],
  providers: [UploadService, LocalStorageService, S3StorageService],
  exports: [UploadService],
})
export class UploadModule {}
