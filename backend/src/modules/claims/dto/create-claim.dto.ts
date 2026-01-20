import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsDateString,
  MaxLength,
  MinLength,
  IsOptional,
  IsArray,
  IsUUID,
} from 'class-validator';
import { CauseOfOccurrence } from '../enums';

export class CreateClaimDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  policyId: string;

  @IsDateString()
  @IsNotEmpty()
  dateOfOccurrence: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  location: string;

  @IsEnum(CauseOfOccurrence)
  @IsNotEmpty()
  cause: CauseOfOccurrence;

  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  description: string;

  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  documentIds?: string[];
}
