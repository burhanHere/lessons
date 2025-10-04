import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  Ip,
} from '@nestjs/common';
import { EmployeeService } from '../service/employee.service';
import { Prisma } from 'generated/prisma';
import { seconds, SkipThrottle, Throttle } from '@nestjs/throttler';
import { MyLoggerService } from 'src/my-logger/my-logger/my-logger.service';

@SkipThrottle()
@Controller('employee')
export class EmployeeController {
  private readonly logger: MyLoggerService = new MyLoggerService(
    EmployeeController.name,
  );

  constructor(private readonly employeeService: EmployeeService) {}

  @Post()
  create(@Body() createEmployeeDto: Prisma.EmployeeCreateInput) {
    this.logger.log('Creating a new employee');
    return this.employeeService.create(createEmployeeDto);
  }

  @SkipThrottle({ default: true })
  @Get()
  findAll(
    @Ip() ip: string,
    @Query('role') role?: 'INTERN' | 'ENGINEER' | 'ADMIN',
  ) {
    this.logger.log(`Request for ALL EMPLOYEES from IP: ${ip}`);
    return this.employeeService.findAll(role);
  }

  @Throttle({ short: { ttl: seconds(10), limit: 2 } })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.employeeService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateEmployeeDto: Prisma.EmployeeUpdateInput,
  ) {
    return this.employeeService.update(+id, updateEmployeeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.employeeService.remove(+id);
  }
}
