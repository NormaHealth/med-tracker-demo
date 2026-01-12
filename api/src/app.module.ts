import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './modules/users/users.module';
import { MedicationsModule } from './modules/medications/medications.module';
import { User } from './modules/users/entities/user.entity';
import { Medication } from './modules/medications/entities/medication.entity';
import { Prescription } from './modules/prescriptions/entities/prescription.entity';
import { SeedService } from './seed/seed.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: ':memory:',
      entities: [User, Medication, Prescription],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([User, Medication, Prescription]),
    UsersModule,
    MedicationsModule,
  ],
  providers: [SeedService],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly seedService: SeedService) {}

  async onModuleInit() {
    await this.seedService.seed();
  }
}
