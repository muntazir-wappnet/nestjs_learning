import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Posts } from 'src/typeorm/entities/Posts';
import { User } from 'src/typeorm/entities/User';
import { CreatePostParams } from 'src/utils/types/posts.types';
import { Repository } from 'typeorm';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Posts) private profileRepository: Repository<Posts>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async createPost(id: number, createPostDetails: CreatePostParams) {
    const user = await this.userRepository.findOneBy({ id });
    if (!user) {
      throw new HttpException('User not found', HttpStatus.BAD_REQUEST);
    }

    const newPost = this.profileRepository.create({
      ...createPostDetails,
      user: user,
    });
    const savedPost = await this.profileRepository.save(newPost);
    return savedPost;
  }
}
