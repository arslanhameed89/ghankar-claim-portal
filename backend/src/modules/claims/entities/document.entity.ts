import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { StorageType } from '../enums';
import { Claim } from './claim.entity';

@Entity('documents')
export class Document {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  @Index()
  claimId: string;

  @ManyToOne(() => Claim, (claim) => claim.documents, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'claimId' })
  claim: Claim;

  @Column({ length: 255 })
  fileName: string;

  @Column({ length: 255 })
  originalName: string;

  @Column({ length: 100 })
  mimeType: string;

  @Column({ type: 'integer' })
  size: number;

  @Column({
    type: 'enum',
    enum: StorageType,
  })
  storageType: StorageType;

  @Column({ length: 500 })
  storagePath: string;

  @CreateDateColumn()
  createdAt: Date;
}
