//append_imports_start

import { PrimaryGeneratedColumn, Entity, Column } from 'typeorm'; //_splitter_
//append_imports_end
@Entity('contact')
export class contact {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;
  @Column({ name: 'phone', nullable: false, type: 'text', primary: false })
  phone: string;
  @Column({ name: 'email', nullable: false, type: 'text', primary: false })
  email: string;
  @Column({ name: 'address', nullable: false, type: 'text', primary: false })
  address: string;
}
