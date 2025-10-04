import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateUserDto } from '../dto/update-user.dto';
import { CreateUserDto } from '../dto/create-user.dto';

@Injectable()
export class UsersService {
  private users: {
    id: number;
    name: string;
    email: string;
    role: 'INTERN' | 'ENGINEER' | 'ADMIN';
  }[] = [
    {
      id: 1,
      name: 'Leanne Graham',
      email: 'Sincere@april.biz',
      role: 'INTERN',
    },
    {
      id: 2,
      name: 'Ervin Howell',
      email: 'Shanna@melissa.tv',
      role: 'INTERN',
    },
    {
      id: 3,
      name: 'Clementine Bauch',
      email: 'Nathan@yesenia.net',
      role: 'ENGINEER',
    },
    {
      id: 4,
      name: 'Patricia Lebsack',
      email: 'Julianne.OConner@kory.org',
      role: 'ENGINEER',
    },
    {
      id: 5,
      name: 'Chelsey Dietrich',
      email: 'Lucio_Hettinger@annie.ca',
      role: 'ADMIN',
    },
  ];

  public async findAllAsync(
    role?: 'INTERN' | 'ENGINEER' | 'ADMIN',
  ): Promise<object[]> {
    if (role) {
      const usersArray = await Promise.resolve(
        this.users.filter((user) => user?.role === role),
      );
      if (!usersArray.length) {
        throw new NotFoundException(`no users with role ${role} found`);
      }
      return usersArray;
    }

    // if role query parameter is not provided return all users
    return await Promise.resolve(this.users);
  }

  public async findOneAsync(id: number): Promise<object> {
    const targetUser = await Promise.resolve(
      this.users.find((user) => user?.id === id),
    );
    if (!targetUser) {
      throw new NotFoundException(`user with id ${id} not found`);
    }
    return targetUser;
  }

  public async createAsync(createUserDto: CreateUserDto): Promise<number> {
    const usersByHighestId = [...this.users.sort((a, b) => b.id - a.id)];
    const newUser = {
      id: usersByHighestId[0].id + 1,
      ...createUserDto,
    };
    const result = this.users.push(newUser);
    return await Promise.resolve(result);
  }

  public async updateOneAsync(
    id: number,
    updateUserDto: UpdateUserDto,
  ): Promise<object> {
    this.users = this.users.map((user) => {
      if (user?.id === Number(id)) {
        return { ...user, ...updateUserDto };
      }
      return user;
    });
    return await this.findOneAsync(id);
  }

  public async deleteOneAsync(id: number): Promise<object> {
    const removedUser = await this.findOneAsync(id);
    this.users = this.users.filter((user) => user?.id !== Number(id));
    return await Promise.resolve(removedUser || {});
  }
}
