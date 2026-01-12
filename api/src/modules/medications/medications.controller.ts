import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { MedicationsService } from './medications.service';
import { DrugPriceService } from '../../services/drug-price.service';

@Controller('medications')
export class MedicationsController {
  constructor(
    private readonly medicationsService: MedicationsService,
    private readonly drugPriceService: DrugPriceService,
  ) {}

  @Get()
  async findAll() {
    return this.medicationsService.findAll();
  }

  @Get(':id/price')
  async getPrice(@Param('id') id: string) {
    const medication = await this.medicationsService.findOne(id);
    
    try {
      const price = await this.drugPriceService.getPrice(medication.name);
      return { medicationId: id, name: medication.name, price };
    } catch (error) {
      throw new NotFoundException(
        `Price not available for medication: ${medication.name}`,
      );
    }
  }
}
