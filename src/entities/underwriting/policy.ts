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
@Entity('policy')
export class policy {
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
    name: 'policy_number',
    nullable: false,
    type: 'text',
    primary: false,
  })
  policy_number: string;
  @Column({ name: 'coverage', nullable: false, type: 'bigint', primary: false })
  coverage: number;
  @Column({ name: 'premium', nullable: false, type: 'bigint', primary: false })
  premium: number;
  @Column({
    name: 'start_date',
    nullable: false,
    type: 'timestamp with time zone',
    primary: false,
  })
  start_date: Date;
  @Column({
    name: 'end_date',
    nullable: false,
    type: 'timestamp with time zone',
    primary: false,
  })
  end_date: Date;
  @Column({ name: 'status', nullable: false, type: 'text', primary: false })
  status: string;
}
