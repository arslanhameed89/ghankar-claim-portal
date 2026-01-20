import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { ClaimStatus, CauseOfOccurrence } from '../enums';
import { Document } from './document.entity';

@Entity('claims')
export class Claim {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  @Index()
  policyId: string;

  @Column({ type: 'date' })
  @Index()
  dateOfOccurrence: Date;

  @Column({ length: 255 })
  location: string;

  @Column({
    type: 'enum',
    enum: CauseOfOccurrence,
  })
  cause: CauseOfOccurrence;

  @Column({ type: 'text' })
  description: string;

  @Column({
    type: 'enum',
    enum: ClaimStatus,
    default: ClaimStatus.SUBMITTED,
  })
  @Index()
  status: ClaimStatus;

  @OneToMany(() => Document, (document) => document.claim, {
    cascade: true,
    eager: true,
  })
  documents: Document[];

  @CreateDateColumn()
  @Index()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
