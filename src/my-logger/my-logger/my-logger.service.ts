import { ConsoleLogger, Injectable } from '@nestjs/common';
import * as fs from 'fs';
import { promises as fsPromises } from 'fs';
import * as path from 'path';

@Injectable()
export class MyLoggerService extends ConsoleLogger {
  log(message: any, context?: string) {
    const entry: string = `[LOG] ${context}\t${message}`;
    void this.logToFile(entry);
    super.log(entry);
  }

  error(message: string, stack?: string, context?: string, ...rest: unknown[]) {
    const entry: string = `[ERROR] ${context}\t${message},\n${stack},\n
    ${rest.toString()}`;
    void this.logToFile(entry);
    super.error(entry);
  }

  async logToFile(entry: string): Promise<void> {
    const formattedEntry = `${Intl.DateTimeFormat('en-US', {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: 'America/Chicago',
    }).format(new Date())}\t${entry}\n`;
    try {
      if (!fs.existsSync(path.join(__dirname, '..', '..', 'logs'))) {
        await fsPromises.mkdir(path.join(__dirname, '..', '..', 'logs'));
      }
      await fsPromises.appendFile(
        path.join(__dirname, '..', '..', 'logs', 'logs.log'),
        formattedEntry,
      );
    } catch (err) {
      if (err instanceof Error) {
        console.error(err.message);
      }
    }
  }
}
