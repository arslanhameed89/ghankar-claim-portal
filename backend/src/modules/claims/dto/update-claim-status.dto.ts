import { IsEnum, IsNotEmpty } from 'class-validator';
import { ClaimStatus } from '../enums';

export class UpdateClaimStatusDto {
  @IsEnum(ClaimStatus)
  @IsNotEmpty()
  status: ClaimStatus;
}
