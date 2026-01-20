import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException } from '@nestjs/common';
import { UploadService } from './upload.service';
import { LocalStorageService } from './local-storage.service';
import { S3StorageService } from './s3-storage.service';
import { Document } from '../../claims/entities';
import { StorageType } from '../../claims/enums';

describe('UploadService', () => {
  let service: UploadService;
  let localStorageService: LocalStorageService;
  let documentRepository: any;

  const mockConfigService = {
    get: jest.fn((key: string) => {
      const config: Record<string, string> = {
        STORAGE_PROVIDER: 'local',
        UPLOAD_DIR: './uploads',
      };
      return config[key];
    }),
  };

  const mockLocalStorageService = {
    upload: jest.fn(),
  };

  const mockS3StorageService = {
    upload: jest.fn(),
  };

  const mockDocumentRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UploadService,
        { provide: ConfigService, useValue: mockConfigService },
        { provide: LocalStorageService, useValue: mockLocalStorageService },
        { provide: S3StorageService, useValue: mockS3StorageService },
        { provide: getRepositoryToken(Document), useValue: mockDocumentRepository },
      ],
    }).compile();

    service = module.get<UploadService>(UploadService);
    localStorageService = module.get<LocalStorageService>(LocalStorageService);
    documentRepository = module.get(getRepositoryToken(Document));

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('validateFile', () => {
    it('should accept valid PDF file', () => {
      const file = {
        mimetype: 'application/pdf',
        size: 1024 * 1024, // 1MB
      } as Express.Multer.File;

      expect(() => service.validateFile(file)).not.toThrow();
    });

    it('should accept valid Word file (docx)', () => {
      const file = {
        mimetype: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        size: 1024 * 1024,
      } as Express.Multer.File;

      expect(() => service.validateFile(file)).not.toThrow();
    });

    it('should accept valid Word file (doc)', () => {
      const file = {
        mimetype: 'application/msword',
        size: 1024 * 1024,
      } as Express.Multer.File;

      expect(() => service.validateFile(file)).not.toThrow();
    });

    it('should reject invalid file type', () => {
      const file = {
        mimetype: 'image/png',
        size: 1024,
      } as Express.Multer.File;

      expect(() => service.validateFile(file)).toThrow(BadRequestException);
      expect(() => service.validateFile(file)).toThrow(/Invalid file type/);
    });

    it('should reject file exceeding size limit', () => {
      const file = {
        mimetype: 'application/pdf',
        size: 15 * 1024 * 1024, // 15MB
      } as Express.Multer.File;

      expect(() => service.validateFile(file)).toThrow(BadRequestException);
      expect(() => service.validateFile(file)).toThrow(/File size exceeds limit/);
    });
  });

  describe('uploadFiles', () => {
    const mockFile: Express.Multer.File = {
      fieldname: 'files',
      originalname: 'test-document.pdf',
      encoding: '7bit',
      mimetype: 'application/pdf',
      buffer: Buffer.from('test content'),
      size: 1024,
      stream: null as any,
      destination: '',
      filename: '',
      path: '',
    };

    const claimId = 'test-claim-id';

    it('should upload files successfully', async () => {
      const storageResult = {
        fileName: 'uuid-test-document.pdf',
        storagePath: `claims/${claimId}/uuid-test-document.pdf`,
        size: 1024,
        mimeType: 'application/pdf',
      };

      const savedDocument = {
        id: 'doc-id',
        claimId,
        fileName: storageResult.fileName,
        originalName: mockFile.originalname,
        mimeType: 'application/pdf',
        size: 1024,
        storageType: StorageType.LOCAL,
        storagePath: storageResult.storagePath,
      };

      mockLocalStorageService.upload.mockResolvedValue(storageResult);
      mockDocumentRepository.create.mockReturnValue(savedDocument);
      mockDocumentRepository.save.mockResolvedValue(savedDocument);

      const result = await service.uploadFiles([mockFile], claimId);

      expect(result.success).toBe(true);
      expect(result.files).toHaveLength(1);
      expect(result.files[0].originalName).toBe('test-document.pdf');
      expect(mockLocalStorageService.upload).toHaveBeenCalledWith(mockFile, claimId);
      expect(mockDocumentRepository.save).toHaveBeenCalled();
    });

    it('should reject invalid file type during upload', async () => {
      const invalidFile = {
        ...mockFile,
        mimetype: 'image/jpeg',
      };

      await expect(service.uploadFiles([invalidFile], claimId)).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('getDocumentsByClaimId', () => {
    it('should return documents for a claim', async () => {
      const documents = [
        { id: '1', claimId: 'claim-1', originalName: 'doc1.pdf' },
        { id: '2', claimId: 'claim-1', originalName: 'doc2.pdf' },
      ];

      mockDocumentRepository.find.mockResolvedValue(documents);

      const result = await service.getDocumentsByClaimId('claim-1');

      expect(result).toEqual(documents);
      expect(mockDocumentRepository.find).toHaveBeenCalledWith({
        where: { claimId: 'claim-1' },
      });
    });
  });
});
