import { UsersService } from '../service/users.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN'): Promise<object[]>;
    findOne(id: number): Promise<object>;
    create(createUserDto: CreateUserDto): Promise<number>;
    updateOne(id: number, updateUserDto: UpdateUserDto): Promise<object>;
    deleteOne(id: number): Promise<object>;
}
