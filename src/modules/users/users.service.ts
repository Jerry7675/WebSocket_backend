import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../lib/prisma.service';
import { User } from '../../lib/prismaExport';
@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<User[]> {
    return this.prisma.user.findMany();
  }

  async findById(id: number): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async create(data: Omit<User, 'id'>): Promise<User> {
    return this.prisma.user.create({ data });
  }

  async update(
    id: number,
    data: Partial<Omit<User, 'id'>>,
  ): Promise<User | null> {
    return this.prisma.user.update({ where: { id }, data });
  }

  async delete(id: number): Promise<User | null> {
    return this.prisma.user.delete({ where: { id } });
  }
}
