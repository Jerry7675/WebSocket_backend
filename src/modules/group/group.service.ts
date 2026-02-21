import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../lib/prisma.service';

@Injectable()
export class GroupService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.group.findMany();
  }

  async findById(id: number) {
    return this.prisma.group.findUnique({ where: { id } });
  }

  async create(data: { name: string }) {
    return this.prisma.group.create({ data });
  }
}
