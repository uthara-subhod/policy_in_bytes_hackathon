//append_imports_start

import {
  PrimaryGeneratedColumn,
  OneToOne,
  JoinColumn,
  Entity,
  Column,
} from 'typeorm'; //_splitter_
import { contact } from './contact'; //_splitter_
//append_imports_end
@Entity('customer')
export class customer {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;
  @Column({ name: 'first_name', nullable: false, type: 'text', primary: false })
  first_name: string;
  @Column({ name: 'last_name', nullable: false, type: 'text', primary: false })
  last_name: string;
  @Column({
    name: 'dob',
    nullable: false,
    type: 'timestamp with time zone',
    primary: false,
  })
  dob: Date;
  @Column({ name: 'gender', nullable: false, type: 'text', primary: false })
  gender: string;
  @Column({
    name: 'national_id',
    nullable: false,
    type: 'text',
    primary: false,
  })
  national_id: string;
  @OneToOne(() => contact, (contact) => contact.id, {
    cascade: true,
    eager: true,
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'contact', referencedColumnName: 'id' })
  contact;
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
