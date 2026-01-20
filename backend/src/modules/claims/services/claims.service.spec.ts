import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { ClaimsService } from './claims.service';
import { ClaimsRepository } from '../repositories';
import { ClaimStatus, CauseOfOccurrence, StorageType } from '../enums';

describe('ClaimsService', () => {
  let service: ClaimsService;
  let repository: ClaimsRepository;

  const mockClaimsRepository = {
    create: jest.fn(),
    findById: jest.fn(),
    findAll: jest.fn(),
    updateStatus: jest.fn(),
    linkDocuments: jest.fn(),
  };

  const mockClaim = {
    id: 'claim-id-1',
    policyId: 'POL-12345',
    dateOfOccurrence: new Date('2024-01-15'),
    location: 'Dubai Marina',
    cause: CauseOfOccurrence.ACCIDENT,
    description: 'Vehicle collision at intersection',
    status: ClaimStatus.SUBMITTED,
    documents: [],
    createdAt: new Date('2024-01-15T10:00:00Z'),
    updatedAt: new Date('2024-01-15T10:00:00Z'),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ClaimsService,
        { provide: ClaimsRepository, useValue: mockClaimsRepository },
      ],
    }).compile();

    service = module.get<ClaimsService>(ClaimsService);
    repository = module.get<ClaimsRepository>(ClaimsRepository);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    const createClaimDto = {
      policyId: 'POL-12345',
      dateOfOccurrence: '2024-01-15',
      location: 'Dubai Marina',
      cause: CauseOfOccurrence.ACCIDENT,
      description: 'Vehicle collision at intersection',
    };

    it('should create a claim successfully', async () => {
      mockClaimsRepository.create.mockResolvedValue(mockClaim);
      mockClaimsRepository.findById.mockResolvedValue(mockClaim);

      const result = await service.create(createClaimDto);

      expect(result.id).toBe('claim-id-1');
      expect(result.policyId).toBe('POL-12345');
      expect(result.status).toBe(ClaimStatus.SUBMITTED);
      expect(mockClaimsRepository.create).toHaveBeenCalled();
    });

    it('should create a claim with document IDs', async () => {
      const dtoWithDocs = {
        ...createClaimDto,
        documentIds: ['doc-1', 'doc-2'],
      };

      mockClaimsRepository.create.mockResolvedValue(mockClaim);
      mockClaimsRepository.findById.mockResolvedValue({
        ...mockClaim,
        documents: [
          { id: 'doc-1', originalName: 'doc1.pdf', mimeType: 'application/pdf', size: 1024, storageType: StorageType.LOCAL },
          { id: 'doc-2', originalName: 'doc2.pdf', mimeType: 'application/pdf', size: 2048, storageType: StorageType.LOCAL },
        ],
      });

      const result = await service.create(dtoWithDocs);

      expect(mockClaimsRepository.linkDocuments).toHaveBeenCalledWith(
        mockClaim.id,
        ['doc-1', 'doc-2'],
      );
      expect(result.documents).toHaveLength(2);
    });
  });

  describe('findAll', () => {
    it('should return all claims with default sorting', async () => {
      const claims = [mockClaim, { ...mockClaim, id: 'claim-id-2' }];
      mockClaimsRepository.findAll.mockResolvedValue([claims, 2]);

      const result = await service.findAll({});

      expect(result.data).toHaveLength(2);
      expect(result.total).toBe(2);
      expect(mockClaimsRepository.findAll).toHaveBeenCalledWith({
        status: undefined,
        sortBy: undefined,
        sortOrder: undefined,
      });
    });

    it('should filter claims by status', async () => {
      const approvedClaims = [{ ...mockClaim, status: ClaimStatus.APPROVED }];
      mockClaimsRepository.findAll.mockResolvedValue([approvedClaims, 1]);

      const result = await service.findAll({ status: ClaimStatus.APPROVED });

      expect(result.data).toHaveLength(1);
      expect(mockClaimsRepository.findAll).toHaveBeenCalledWith({
        status: ClaimStatus.APPROVED,
        sortBy: undefined,
        sortOrder: undefined,
      });
    });

    it('should sort claims by dateOfOccurrence ascending', async () => {
      mockClaimsRepository.findAll.mockResolvedValue([[mockClaim], 1]);

      await service.findAll({
        sortBy: 'dateOfOccurrence',
        sortOrder: 'asc',
      });

      expect(mockClaimsRepository.findAll).toHaveBeenCalledWith({
        status: undefined,
        sortBy: 'dateOfOccurrence',
        sortOrder: 'asc',
      });
    });
  });

  describe('updateStatus', () => {
    it('should update claim status successfully', async () => {
      const updatedClaim = { ...mockClaim, status: ClaimStatus.IN_REVIEW };
      mockClaimsRepository.findById.mockResolvedValue(mockClaim);
      mockClaimsRepository.updateStatus.mockResolvedValue(updatedClaim);

      const result = await service.updateStatus('claim-id-1', {
        status: ClaimStatus.IN_REVIEW,
      });

      expect(result.status).toBe(ClaimStatus.IN_REVIEW);
      expect(mockClaimsRepository.updateStatus).toHaveBeenCalledWith(
        'claim-id-1',
        ClaimStatus.IN_REVIEW,
      );
    });

    it('should throw NotFoundException if claim does not exist', async () => {
      mockClaimsRepository.findById.mockResolvedValue(null);

      await expect(
        service.updateStatus('non-existent-id', {
          status: ClaimStatus.APPROVED,
        }),
      ).rejects.toThrow(NotFoundException);
    });
  });
});
