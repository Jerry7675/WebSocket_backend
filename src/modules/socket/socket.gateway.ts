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

@WebSocketGateway({
  namespace: '/socket',
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
  },
})
export class SocketGateway implements OnGatewayConnection, OnGatewayDisconnect {
  private readonly logger = new Logger(SocketGateway.name);

  constructor(private readonly prisma: PrismaService) {}

  async handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
    // TODO: Add userId extraction from handshake/auth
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
      userId: number;
    },
    @ConnectedSocket() client: Socket,
  ) {
    // Generate unique messageId
    const messageId = `${data.userId}-${data.groupId}-${Date.now()}`;
    // Queue message (stub)
    await this.queueMessage({ ...data, messageId });
    // Broadcast immediately to group
    await this.broadcastToGroup(data.groupId, {
      messageId,
      content: data.message,
      userId: data.userId,
      groupId: data.groupId,
      sentAt: new Date().toISOString(),
    });
    return { status: 'queued', messageId };
  }

  // Stub: Queue message for DB write
  async queueMessage(message: {
    groupId: number;
    message: string;
    userId: number;
    messageId: string;
  }) {
    // TODO: Implement queue (e.g., Redis, Bull)
    // For now, call consumer directly
    await this.consumeQueue(message);
  }

  // Stub: Consume queue and write to DB
  async consumeQueue(message: {
    groupId: number;
    message: string;
    userId: number;
    messageId: string;
  }) {
    await this.prisma.message.create({
      data: {
        messageId: message.messageId,
        content: message.message,
        groupId: message.groupId,
        userId: message.userId,
      },
    });
  }

  // Broadcast to all users in group
  async broadcastToGroup(groupId: number, payload: any) {
    // Find all users in group
    const group = await this.prisma.group.findUnique({
      where: { id: groupId },
      include: { messages: { select: { userId: true } } },
    });
    if (!group) return;
    const userIds = Array.from(new Set(group.messages.map((m) => m.userId)));
    for (const userId of userIds) {
      const connection = await this.prisma.connection.findFirst({
        where: { userId },
      });
      if (connection) {
        // Emit to user's socket
        // TODO: Use server instance to emit if needed
      }
    }
  }
}
