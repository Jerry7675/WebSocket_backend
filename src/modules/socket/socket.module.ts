import { Module } from '@nestjs/common';
import { SocketGateway } from './socket.gateway';
import { PrismaService } from '../../lib/prisma.service';
import { SocketController } from './socket.controller';

@Module({
  imports: [],
  controllers: [SocketController],
  providers: [SocketGateway, PrismaService],
})
export class SocketModule {}
