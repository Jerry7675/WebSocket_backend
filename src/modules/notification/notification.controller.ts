import { Controller, Get, Post, Body, Param, Patch } from '@nestjs/common';
import { NotificationService } from './notification.service';

@Controller('notification')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post()
  async create(
    @Body() body: { userId: number; message: string; type: string },
  ) {
    return this.notificationService.createNotification({
      ...body,
      read: false,
    });
  }

  @Get(':userId')
  async getUserNotifications(@Param('userId') userId: string) {
    return this.notificationService.getUserNotifications(Number(userId));
  }

  @Patch('read/:id')
  async markAsRead(@Param('id') id: string) {
    return this.notificationService.markAsRead(Number(id));
  }
}
