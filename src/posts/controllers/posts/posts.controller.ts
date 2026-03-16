import { Body, Controller, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { CreatePostDto } from 'src/posts/dtos/CreatePost.dto';
import { PostsService } from 'src/posts/services/posts/posts.service';

@Controller('posts')
export class PostsController {
  constructor(private postsService: PostsService) {}

  @Post(':id')
  async createPost(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() createPostDto: CreatePostDto,
  ) {
    const post = await this.postsService.createPost(id, createPostDto);
    return post;
  }
}
