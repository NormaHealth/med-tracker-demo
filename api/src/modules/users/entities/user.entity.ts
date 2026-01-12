import { Entity, PrimaryColumn, Column, OneToMany } from 'typeorm';
import { Prescription } from '../../prescriptions/entities/prescription.entity';

@Entity()
export class User {
  @PrimaryColumn()
  id: string;

  @Column()
  name: string;

  @Column()
  email: string;

  @OneToMany(() => Prescription, (prescription) => prescription.user)
  prescriptions: Prescription[];
}
