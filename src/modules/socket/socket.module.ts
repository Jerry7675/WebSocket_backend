import { Module } from '@nestjs/common';

import { SocketGateway } from './socket.gateway';
import { PrismaService } from '../../lib/prisma.service';
import { SocketController } from './socket.controller';
import { NotificationService } from '../notification/notification.service';

@Module({
  imports: [],
  controllers: [SocketController],
  providers: [SocketGateway, PrismaService, NotificationService],
})
export class SocketModule {}
