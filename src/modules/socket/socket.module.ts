import { Module } from '@nestjs/common';
import { SocketGateway } from './socket.gateway';
import { PrismaService } from '../../lib/prisma.service';

@Module({
  providers: [SocketGateway, PrismaService],
})
export class SocketModule {}
