import { UpdateUserDto } from '../dto/update-user.dto';
import { CreateUserDto } from '../dto/create-user.dto';
export declare class UsersService {
    private users;
    findAllAsync(role?: 'INTERN' | 'ENGINEER' | 'ADMIN'): Promise<object[]>;
    findOneAsync(id: number): Promise<object>;
    createAsync(createUserDto: CreateUserDto): Promise<number>;
    updateOneAsync(id: number, updateUserDto: UpdateUserDto): Promise<object>;
    deleteOneAsync(id: number): Promise<object>;
}
