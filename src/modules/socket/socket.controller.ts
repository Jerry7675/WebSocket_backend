import { Controller, Get } from '@nestjs/common';

@Controller('socket')
export class SocketController {
  @Get('status')
  getSocketStatus() {
    return { status: 'ok', message: 'Socket endpoint is active' };
  }
}
