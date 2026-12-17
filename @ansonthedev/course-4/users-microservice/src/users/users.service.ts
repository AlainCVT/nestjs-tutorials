import { Injectable } from '@nestjs/common';
import { CreateUserDTO } from './dto/CreateUser.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/User.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private usersRepository: Repository<User>,
  ) {}

  createUser(createUserDto: CreateUserDTO) {
    const newUser = this.usersRepository.create(createUserDto);
    return this.usersRepository.save(newUser);
  }

  getUserById(userId: string) {
    return this.usersRepository.findOne({
      where: { id: userId },
      relations: { payments: true },
    });
  }
}
