import { Module } from '@nestjs/common';
import { SocketModule } from './modules/socket/socket.module';
import { UsersModule } from './modules/users/users.module';

import { GroupModule } from './modules/group/group.module';
import { NotificationModule } from './modules/notification/notification.module';

@Module({
  imports: [SocketModule, UsersModule, GroupModule, NotificationModule],
})
export class AppModule {}
