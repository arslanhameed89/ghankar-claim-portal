import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ClaimsService } from '../services';
import {
  CreateClaimDto,
  UpdateClaimStatusDto,
  ClaimQueryDto,
  ClaimResponseDto,
  ClaimsListResponseDto,
} from '../dto';

@Controller('claims')
export class ClaimsController {
  constructor(private readonly claimsService: ClaimsService) {}

  @Post()
  async create(@Body() createClaimDto: CreateClaimDto): Promise<ClaimResponseDto> {
    return this.claimsService.create(createClaimDto);
  }

  @Get()
  async findAll(@Query() query: ClaimQueryDto): Promise<ClaimsListResponseDto> {
    return this.claimsService.findAll(query);
  }

  @Patch(':id')
  async updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateStatusDto: UpdateClaimStatusDto,
  ): Promise<ClaimResponseDto> {
    return this.claimsService.updateStatus(id, updateStatusDto);
  }
}
