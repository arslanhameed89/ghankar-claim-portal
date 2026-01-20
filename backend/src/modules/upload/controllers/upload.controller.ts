import {
  Controller,
  Post,
  BadRequestException,
  Req,
} from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import { UploadService } from '../services';
import { UploadResponseDto } from '../dto';

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('documents')
  async uploadDocuments(
    @Req() req: FastifyRequest,
  ): Promise<UploadResponseDto> {
    const parts = req.parts();
    const files: Express.Multer.File[] = [];
    let claimId: string | undefined;

    for await (const part of parts) {
      if (part.type === 'field' && part.fieldname === 'claimId') {
        claimId = part.value as string;
      } else if (part.type === 'file') {
        const buffer = await part.toBuffer();
        files.push({
          fieldname: part.fieldname,
          originalname: part.filename,
          encoding: part.encoding,
          mimetype: part.mimetype,
          buffer,
          size: buffer.length,
        } as Express.Multer.File);
      }
    }

    if (!claimId) {
      throw new BadRequestException('claimId is required');
    }

    if (files.length === 0) {
      throw new BadRequestException('At least one file is required');
    }

    if (files.length > 5) {
      throw new BadRequestException('Maximum 5 files allowed per upload');
    }

    return this.uploadService.uploadFiles(files, claimId);
  }
}
