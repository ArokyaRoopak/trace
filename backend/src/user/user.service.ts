import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);
  constructor(private prismaService: PrismaService) {}

  async create(data: CreateUserDto) {
    return this.prismaService.user.create({ data });
  }

  async findAll() {
    this.logger.log('retrieving all the users');
    return this.prismaService.user.findMany();
  }
}
