import { ConsoleLogger } from '@nestjs/common';
export declare class MyLoggerService extends ConsoleLogger {
    log(message: any, context?: string): void;
    error(message: string, stack?: string, context?: string, ...rest: unknown[]): void;
    logToFile(entry: string): Promise<void>;
}
