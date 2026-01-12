import { Entity, PrimaryColumn, Column, OneToMany } from 'typeorm';
import { Prescription } from '../../prescriptions/entities/prescription.entity';

@Entity()
export class Medication {
  @PrimaryColumn()
  id: string;

  @Column()
  name: string;

  @Column()
  dosage: string;

  @Column()
  frequency: string;

  @OneToMany(() => Prescription, (prescription) => prescription.medication)
  prescriptions: Prescription[];
}
