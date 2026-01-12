import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Medication } from '../../medications/entities/medication.entity';

@Entity()
export class Prescription {
  @PrimaryColumn()
  id: string;

  @Column()
  userId: string;

  @Column()
  medicationId: string;

  @Column({ type: 'date' })
  startDate: string;

  @Column({ type: 'date', nullable: true })
  endDate: string | null;

  @ManyToOne(() => User, (user) => user.prescriptions)
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Medication, (medication) => medication.prescriptions)
  @JoinColumn({ name: 'medicationId' })
  medication: Medication;
}
