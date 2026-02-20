import { Module } from '@nestjs/common';
import { SocketModule } from './modules/socket/socket.module';
import { UsersModule } from './modules/users/users.module';
import { GroupModule } from './modules/group/group.module';

@Module({
  imports: [SocketModule, UsersModule, GroupModule],
})
export class AppModule {}
