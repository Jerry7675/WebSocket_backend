import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Socket } from 'socket.io';
import { PrismaService } from '../../lib/prisma.service';

@WebSocketGateway({ namespace: '/socket' })
export class SocketGateway implements OnGatewayConnection, OnGatewayDisconnect {
  private readonly logger = new Logger(SocketGateway.name);

  constructor(private readonly prisma: PrismaService) {}

  async handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
    // Optionally, track connection in DB
    await this.prisma.connection.create({
      data: { socketId: client.id },
    });
  }

  async handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
    await this.prisma.connection.deleteMany({ where: { socketId: client.id } });
  }

  @SubscribeMessage('send_message')
  async handleMessage(
    @MessageBody()
    data: {
      groupId: number;
      message: string;
      messageId: string;
      userId: number;
    },
    @ConnectedSocket() client: Socket,
  ) {
    // Save message to DB
    const saved = await this.prisma.message.create({
      data: {
        messageId: data.messageId,
        content: data.message,
        groupId: data.groupId,
        userId: data.userId,
      },
    });
    // Find all users who have sent messages in the group
    const messages = await this.prisma.message.findMany({
      where: { groupId: data.groupId },
      select: { userId: true },
    });
    const userIds = Array.from(new Set(messages.map((m) => m.userId)));
    for (const userId of userIds) {
      // Find connection for user
      const connection = await this.prisma.connection.findFirst({
        where: { userId: userId },
      });
      if (connection) {
        client.to(connection.socketId).emit('receive_message', saved);
      }
    }
    return saved;
  }
}
