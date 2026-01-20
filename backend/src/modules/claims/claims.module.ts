import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Claim, Document } from './entities';
import { ClaimsController } from './controllers';
import { ClaimsService } from './services';
import { ClaimsRepository } from './repositories';

@Module({
  imports: [TypeOrmModule.forFeature([Claim, Document])],
  controllers: [ClaimsController],
  providers: [ClaimsService, ClaimsRepository],
  exports: [TypeOrmModule, ClaimsService],
})
export class ClaimsModule {}
