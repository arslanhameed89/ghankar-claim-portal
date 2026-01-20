import { IsEnum, IsOptional, IsIn } from 'class-validator';
import { ClaimStatus } from '../enums';

export class ClaimQueryDto {
  @IsOptional()
  @IsEnum(ClaimStatus)
  status?: ClaimStatus;

  @IsOptional()
  @IsIn(['createdAt', 'dateOfOccurrence'])
  sortBy?: 'createdAt' | 'dateOfOccurrence' = 'createdAt';

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc' = 'desc';
}
