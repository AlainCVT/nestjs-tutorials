import { Inject, Injectable } from '@nestjs/common';
import { CreatePaymentDTO } from './dto/CreatePayment.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Payment } from '../entities/Payment.entity.js';
import { Repository } from 'typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';
import { User } from '../entities/User.entity.js';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment) private paymentsRepository: Repository<Payment>,
    @Inject('NATS_SERVICE') private natsClient: ClientProxy,
  ) {}

  async createPayment({ userId, ...createPaymentDto }: CreatePaymentDTO) {
    const user = await lastValueFrom<User>(
      this.natsClient.send({ cmd: 'getUserById' }, { userId }),
    );

    if (user) {
      const newPayment = this.paymentsRepository.create({
        ...createPaymentDto,
        user,
      });

      return this.paymentsRepository.save(newPayment);
    }

    return null;
  }
}
