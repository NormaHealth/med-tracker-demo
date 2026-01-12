import { Injectable } from '@nestjs/common';

@Injectable()
export class DrugPriceService {
  private readonly prices: Record<string, number> = {
    'Lisinopril': 12.99,
    'Metformin': 8.50,
    'Atorvastatin': 15.75,
    'Omeprazole': 22.00,
    'Amlodipine': 11.25,
    'Levothyroxine': 18.99,
  };

  async getPrice(medicationName: string): Promise<number> {
    // Simulate slow external API - 2 second delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const price = this.prices[medicationName];
    if (!price) {
      throw new Error(`Price not found for medication: ${medicationName}`);
    }
    return price;
  }
}
