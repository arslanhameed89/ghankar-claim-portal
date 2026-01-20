import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { ClaimsRepository } from '../repositories';
import {
  CreateClaimDto,
  UpdateClaimStatusDto,
  ClaimQueryDto,
  ClaimResponseDto,
  ClaimsListResponseDto,
  ClaimListItemDto,
  DocumentResponseDto,
} from '../dto';
import { Claim, Document } from '../entities';

@Injectable()
export class ClaimsService {
  private readonly logger = new Logger(ClaimsService.name);

  constructor(private readonly claimsRepository: ClaimsRepository) {}

  async create(createClaimDto: CreateClaimDto): Promise<ClaimResponseDto> {
    const { documentIds, ...claimData } = createClaimDto;

    const claim = await this.claimsRepository.create({
      ...claimData,
      dateOfOccurrence: new Date(claimData.dateOfOccurrence),
    });

    if (documentIds && documentIds.length > 0) {
      await this.claimsRepository.linkDocuments(claim.id, documentIds);
    }

    const savedClaim = await this.claimsRepository.findById(claim.id);
    if (!savedClaim) {
      throw new NotFoundException('Claim not found after creation');
    }

    this.logger.log(`Claim created: ${savedClaim.id}`);

    return this.toClaimResponse(savedClaim);
  }

  async findAll(query: ClaimQueryDto): Promise<ClaimsListResponseDto> {
    const [claims, total] = await this.claimsRepository.findAll({
      status: query.status,
      sortBy: query.sortBy,
      sortOrder: query.sortOrder,
    });

    return {
      data: claims.map((claim) => this.toClaimListItem(claim)),
      total,
    };
  }

  async updateStatus(
    id: string,
    updateStatusDto: UpdateClaimStatusDto,
  ): Promise<ClaimResponseDto> {
    const claim = await this.claimsRepository.findById(id);

    if (!claim) {
      throw new NotFoundException(`Claim with ID ${id} not found`);
    }

    const updatedClaim = await this.claimsRepository.updateStatus(
      id,
      updateStatusDto.status,
    );

    if (!updatedClaim) {
      throw new NotFoundException(`Claim with ID ${id} not found after update`);
    }

    this.logger.log(`Claim ${id} status updated to ${updateStatusDto.status}`);

    return this.toClaimResponse(updatedClaim);
  }

  private formatDate(date: Date | string): string {
    const d = date instanceof Date ? date : new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  }

  private formatDateTime(date: Date | string): string {
    const d = date instanceof Date ? date : new Date(date);
    return d.toISOString();
  }

  private toClaimResponse(claim: Claim): ClaimResponseDto {
    return {
      id: claim.id,
      policyId: claim.policyId,
      dateOfOccurrence: this.formatDate(claim.dateOfOccurrence),
      location: claim.location,
      cause: claim.cause,
      description: claim.description,
      status: claim.status,
      documents: (claim.documents || []).map((doc) => this.toDocumentResponse(doc)),
      createdAt: this.formatDateTime(claim.createdAt),
      updatedAt: this.formatDateTime(claim.updatedAt),
    };
  }

  private toClaimListItem(claim: Claim): ClaimListItemDto {
    return {
      id: claim.id,
      policyId: claim.policyId,
      dateOfOccurrence: this.formatDate(claim.dateOfOccurrence),
      location: claim.location,
      cause: claim.cause,
      status: claim.status,
      createdAt: this.formatDateTime(claim.createdAt),
    };
  }

  private toDocumentResponse(document: Document): DocumentResponseDto {
    return {
      id: document.id,
      originalName: document.originalName,
      mimeType: document.mimeType,
      size: document.size,
      storageType: document.storageType,
    };
  }
}
