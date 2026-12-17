import { Module } from '@nestjs/common';
import { PaymentsModule } from './payments/payments.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [PaymentsModule, UsersModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
