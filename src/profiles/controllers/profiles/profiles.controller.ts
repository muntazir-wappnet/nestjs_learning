import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { CreateUserProfileDto } from 'src/profiles/dtos/CreateProfile.dto';
import { ProfilesService } from 'src/profiles/services/profiles/profiles.service';

@Controller('profiles')
export class ProfilesController {
  constructor(private profilesService: ProfilesService) {}

  @Get()
  getProfiles() {
    return this.profilesService.getProfiles();
  }

  @Post(':id')
  async createProfile(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() createUserProfileDto: CreateUserProfileDto,
  ) {
    const profile = await this.profilesService.createProfile(
      id,
      createUserProfileDto,
    );
    return profile;
  }

  @Delete(':id')
  async deleteProfileById(@Param('id', ParseIntPipe) id: number) {
    await this.profilesService.deleteProfileById(id);
    return { message: 'Profile deleted successfully' };
  }
}
