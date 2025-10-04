import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  ValidationPipe,
} from '@nestjs/common';
import { UsersService } from '../service/users.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  //   GET /users
  @Get()
  public async findAll(
    @Query('role', ValidationPipe) role?: 'INTERN' | 'ENGINEER' | 'ADMIN',
  ): Promise<object[]> {
    return await this.usersService.findAllAsync(role);
  }

  //   GET /users/:id
  @Get(':id')
  public async findOne(@Param('id', ParseIntPipe) id: number): Promise<object> {
    return await this.usersService.findOneAsync(id);
  }

  //   POST /users
  @Post()
  public async create(
    @Body(ValidationPipe)
    createUserDto: CreateUserDto,
  ): Promise<number> {
    return await this.usersService.createAsync(createUserDto);
  }
  //   PATCH /users/:id
  @Patch(':id')
  public async updateOne(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updateUserDto: UpdateUserDto,
  ) {
    return await this.usersService.updateOneAsync(id, updateUserDto);
  }
  //   DELETE /users/:id
  @Delete(':id')
  public async deleteOne(@Param('id', ParseIntPipe) id: number) {
    return await this.usersService.deleteOneAsync(id);
  }
}
