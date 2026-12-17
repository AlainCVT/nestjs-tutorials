import { Module } from '@nestjs/common';
import { PaymentsController } from './payments.controller.js';
import { PaymentsService } from './payments.service.js';
import { NatsClientModule } from '../nats-client/nats-client.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from '../entities/Payment.entity.js';
import { User } from '../entities/User.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Payment, User]), NatsClientModule],
  controllers: [PaymentsController],
  providers: [PaymentsService],
})
export class PaymentsModule {}
