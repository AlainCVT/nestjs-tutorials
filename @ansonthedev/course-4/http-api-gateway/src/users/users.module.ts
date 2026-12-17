import { Module } from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { NatsClientModule } from '../nats-client/nats-client.module.js';

@Module({
  imports: [NatsClientModule],
  controllers: [UsersController],
})
export class UsersModule {}
