import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../lib/prisma.service';

@Injectable()
export class NotificationService {
  constructor(private readonly prisma: PrismaService) {}

  async createNotification(data: {
    userId: number;
    message: string;
    type: string;
    read?: boolean;
  }) {
    return this.prisma.notification.create({ data });
  }

  async getUserNotifications(userId: number) {
    return this.prisma.notification.findMany({ where: { userId } });
  }

  async markAsRead(notificationId: number) {
    return this.prisma.notification.update({
      where: { id: notificationId },
      data: { read: true },
    });
  }
}
