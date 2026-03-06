import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/typeorm/entities/User';
import { CreateUserParams, UpdateUserParams } from 'src/utils/types/user.types';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}
  fetchUsers() {
    return this.userRepository.find({
      relations: ['profile', 'posts'],
    });
  }

  createUser(userDetails: CreateUserParams) {
    const newUser = this.userRepository.create({
      ...userDetails,
      createdAt: new Date(),
    });
    return this.userRepository.save(newUser);
  }

  async updateUserById(id: number, updateUserDetails: UpdateUserParams) {
    await this.userRepository.update({ id }, { ...updateUserDetails });
    return this.userRepository.findOneBy({ id });
  }

  deleteUserById(id: number) {
    return this.userRepository.delete({ id });
  }

  async getUserById(id: number) {
    return this.userRepository.findOne({
      where: { id },
      relations: ['profile'],
    });
  }
}
