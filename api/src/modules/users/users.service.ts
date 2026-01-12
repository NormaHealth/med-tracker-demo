import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { DrugPriceService } from '../../services/drug-price.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly drugPriceService: DrugPriceService,
  ) {}

  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  async findWithPrescriptions(id: string) {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: ['prescriptions', 'prescriptions.medication'],
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    // Fetch prices for each medication
    const prescriptionsWithPrices = await Promise.all(
      user.prescriptions.map(async (prescription) => {
        const price = await this.drugPriceService.getPrice(
          prescription.medication.name,
        );
        return {
          ...prescription,
          medication: {
            ...prescription.medication,
            price,
          },
        };
      }),
    );

    return {
      ...user,
      prescriptions: prescriptionsWithPrices,
    };
  }
}
