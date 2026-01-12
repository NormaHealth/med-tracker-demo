import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../modules/users/entities/user.entity';
import { Medication } from '../modules/medications/entities/medication.entity';
import { Prescription } from '../modules/prescriptions/entities/prescription.entity';

@Injectable()
export class SeedService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Medication)
    private readonly medicationRepository: Repository<Medication>,
    @InjectRepository(Prescription)
    private readonly prescriptionRepository: Repository<Prescription>,
  ) {}

  async seed() {
    // Seed Users
    const users = [
      { id: '1', name: 'Eleanor Rigby', email: 'eleanor@example.com' },
      { id: '2', name: 'Walter Bishop', email: 'walter@example.com' },
      { id: '3', name: 'Marge Gunderson', email: 'marge@example.com' },
    ];

    for (const userData of users) {
      const user = this.userRepository.create(userData);
      await this.userRepository.save(user);
    }

    // Seed Medications
    const medications = [
      { id: '1', name: 'Lisinopril', dosage: '10mg', frequency: 'once daily' },
      { id: '2', name: 'Metformin', dosage: '500mg', frequency: 'twice daily' },
      { id: '3', name: 'Atorvastatin', dosage: '20mg', frequency: 'once at bedtime' },
      { id: '4', name: 'Omeprazole', dosage: '20mg', frequency: 'once daily before breakfast' },
      { id: '5', name: 'Amlodipine', dosage: '5mg', frequency: 'once daily' },
      { id: '6', name: 'Levothyroxine', dosage: '50mcg', frequency: 'once daily on empty stomach' },
    ];

    for (const medData of medications) {
      const medication = this.medicationRepository.create(medData);
      await this.medicationRepository.save(medication);
    }

    // Seed Prescriptions
    // Eleanor takes Lisinopril and Metformin
    // Walter takes Atorvastatin, Omeprazole, and Amlodipine
    // Marge takes Levothyroxine and Lisinopril
    const prescriptions = [
      // Eleanor's prescriptions
      { id: '1', userId: '1', medicationId: '1', startDate: '2024-01-15', endDate: null },
      { id: '2', userId: '1', medicationId: '2', startDate: '2024-02-01', endDate: null },
      // Walter's prescriptions
      { id: '3', userId: '2', medicationId: '3', startDate: '2023-11-01', endDate: null },
      { id: '4', userId: '2', medicationId: '4', startDate: '2023-11-15', endDate: null },
      { id: '5', userId: '2', medicationId: '5', startDate: '2024-01-01', endDate: null },
      // Marge's prescriptions
      { id: '6', userId: '3', medicationId: '6', startDate: '2024-03-01', endDate: null },
      { id: '7', userId: '3', medicationId: '1', startDate: '2024-03-01', endDate: null },
    ];

    for (const prescriptionData of prescriptions) {
      const prescription = this.prescriptionRepository.create(prescriptionData);
      await this.prescriptionRepository.save(prescription);
    }

    console.log('Database seeded successfully');
  }
}
