"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
let UsersService = class UsersService {
    users = [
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
    async findAllAsync(role) {
        if (role) {
            const usersArray = await Promise.resolve(this.users.filter((user) => user?.role === role));
            if (!usersArray.length) {
                throw new common_1.NotFoundException(`no users with role ${role} found`);
            }
            return usersArray;
        }
        return await Promise.resolve(this.users);
    }
    async findOneAsync(id) {
        const targetUser = await Promise.resolve(this.users.find((user) => user?.id === id));
        if (!targetUser) {
            throw new common_1.NotFoundException(`user with id ${id} not found`);
        }
        return targetUser;
    }
    async createAsync(createUserDto) {
        const usersByHighestId = [...this.users.sort((a, b) => b.id - a.id)];
        const newUser = {
            id: usersByHighestId[0].id + 1,
            ...createUserDto,
        };
        const result = this.users.push(newUser);
        return await Promise.resolve(result);
    }
    async updateOneAsync(id, updateUserDto) {
        this.users = this.users.map((user) => {
            if (user?.id === Number(id)) {
                return { ...user, ...updateUserDto };
            }
            return user;
        });
        return await this.findOneAsync(id);
    }
    async deleteOneAsync(id) {
        const removedUser = await this.findOneAsync(id);
        this.users = this.users.filter((user) => user?.id !== Number(id));
        return await Promise.resolve(removedUser || {});
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)()
], UsersService);
//# sourceMappingURL=users.service.js.map