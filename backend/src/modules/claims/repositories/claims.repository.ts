import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Claim } from '../entities';
import { ClaimStatus } from '../enums';

export interface FindClaimsOptions {
  status?: ClaimStatus;
  sortBy?: 'createdAt' | 'dateOfOccurrence';
  sortOrder?: 'asc' | 'desc';
}

@Injectable()
export class ClaimsRepository {
  constructor(
    @InjectRepository(Claim)
    private readonly repository: Repository<Claim>,
  ) {}

  async create(data: Partial<Claim>): Promise<Claim> {
    const claim = this.repository.create(data);
    return this.repository.save(claim);
  }

  async findById(id: string): Promise<Claim | null> {
    return this.repository.findOne({
      where: { id },
      relations: ['documents'],
    });
  }

  async findAll(options: FindClaimsOptions = {}): Promise<[Claim[], number]> {
    const { status, sortBy = 'createdAt', sortOrder = 'desc' } = options;

    const queryBuilder = this.repository
      .createQueryBuilder('claim')
      .leftJoinAndSelect('claim.documents', 'documents');

    if (status) {
      queryBuilder.where('claim.status = :status', { status });
    }

    queryBuilder.orderBy(`claim.${sortBy}`, sortOrder.toUpperCase() as 'ASC' | 'DESC');

    const [claims, total] = await queryBuilder.getManyAndCount();

    return [claims, total];
  }

  async updateStatus(id: string, status: ClaimStatus): Promise<Claim | null> {
    await this.repository.update(id, { status });
    return this.findById(id);
  }

  async linkDocuments(claimId: string, documentIds: string[]): Promise<void> {
    if (!documentIds || documentIds.length === 0) return;

    await this.repository
      .createQueryBuilder()
      .update('documents')
      .set({ claimId })
      .where('id IN (:...documentIds)', { documentIds })
      .execute();
  }
}
