import { Controller, Get, Post, Body, Logger } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
  private readonly logger = new Logger(UserController.name);
  constructor(private readonly usersService: UserService) {}

  @Post()
  create(@Body() userData: { email: string; name?: string }) {
    this.logger.log(`Creating user with email: ${userData.email}`);
    return this.usersService.create(userData);
  }

  @Get()
  findAll() {
    this.logger.log('Fetching all users.');
    return this.usersService.findAll();
  }
}
