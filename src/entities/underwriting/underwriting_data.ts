//append_imports_start

import {
  PrimaryGeneratedColumn,
  OneToOne,
  JoinColumn,
  Entity,
  Column,
} from 'typeorm'; //_splitter_
import { customer } from './customer'; //_splitter_
//append_imports_end
@Entity('underwriting_data')
export class underwriting_data {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;
  @OneToOne(() => customer, (customer) => customer.id, {
    cascade: true,
    eager: true,
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'customer_id', referencedColumnName: 'id' })
  customer_id;
  @Column({
    name: 'risk_score',
    nullable: false,
    type: 'bigint',
    primary: false,
  })
  risk_score: number;
  @Column({
    name: 'predicted_claim_probabilitily',
    nullable: false,
    type: 'bigint',
    primary: false,
  })
  predicted_claim_probabilitily: number;
  @Column({
    name: 'reccommended_coverage',
    nullable: false,
    type: 'bigint',
    primary: false,
  })
  reccommended_coverage: number;
  @Column({
    name: 'reccomended_premium',
    nullable: false,
    type: 'bigint',
    primary: false,
  })
  reccomended_premium: number;
  @Column({
    name: 'eligibility',
    nullable: false,
    type: 'boolean',
    primary: false,
  })
  eligibility: boolean;
  @Column({
    name: 'features_used',
    nullable: false,
    type: 'text',
    primary: false,
  })
  features_used: string;
  @Column({
    name: 'created_at',
    nullable: true,
    precision: 6,
    type: 'timestamp with time zone',
    primary: false,
    default: () => 'CURRENT_TIMESTAMP',
  })
  created_at: Date;
}
