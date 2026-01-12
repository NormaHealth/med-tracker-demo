import { Controller, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAll() {
    return this.usersService.findAll();
  }

  @Get(':id/prescriptions')
  async getUserPrescriptions(@Param('id') id: string) {
    try {
      const user = await this.usersService.findWithPrescriptions(id);
      return user;
    } catch (error) {
      // BUG: silently swallows error and returns 200
      return { prescriptions: [] };
    }
  }
}
