import { Module } from '@nestjs/common';
import { NatsClientModule } from '../nats-client/nats-client.module.js';
import { PaymentsController } from './payments.controller.js';

@Module({
  imports: [NatsClientModule],
  controllers: [PaymentsController],
})
export class PaymentsModule {}
