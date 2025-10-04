import { EmployeeService } from '../service/employee.service';
import { Prisma } from 'generated/prisma';
export declare class EmployeeController {
    private readonly employeeService;
    private readonly logger;
    constructor(employeeService: EmployeeService);
    create(createEmployeeDto: Prisma.EmployeeCreateInput): Promise<{
        name: string;
        email: string;
        role: import("generated/prisma").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }>;
    findAll(ip: string, role?: 'INTERN' | 'ENGINEER' | 'ADMIN'): Promise<{
        name: string;
        email: string;
        role: import("generated/prisma").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }[]>;
    findOne(id: string): Promise<{
        name: string;
        email: string;
        role: import("generated/prisma").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    } | null>;
    update(id: string, updateEmployeeDto: Prisma.EmployeeUpdateInput): Promise<{
        name: string;
        email: string;
        role: import("generated/prisma").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }>;
    remove(id: string): Promise<{
        name: string;
        email: string;
        role: import("generated/prisma").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }>;
}
