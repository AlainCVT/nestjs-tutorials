import { Controller } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { CreateUserDTO } from './dto/CreateUser.dto.js';
import { UsersService } from './users.service.js';
import { GetUserDTO } from './dto/GetUser.dto.js';
import { CreatePaymentDTO } from '../payments/dto/CreatePayment.dto.js';

@Controller()
export class UsersController {
  constructor(private usersService: UsersService) {}

  @MessagePattern({ cmd: 'createUser' })
  createUser(@Payload() createUserDto: CreateUserDTO) {
    return this.usersService.createUser(createUserDto);
  }

  @MessagePattern({ cmd: 'getUserById' })
  getUserById(@Payload() getUserDto: GetUserDTO) {
    const { userId } = getUserDto;
    return this.usersService.getUserById(userId);
  }

  @EventPattern('paymentCreated')
  paymentCreated(@Payload() data: CreatePaymentDTO) {
    console.log(data);
  }
}
