import { Injectable, LoggerService } from '@nestjs/common';
import * as winston from 'winston';
import { traceStorage } from './trace.storage';

@Injectable()
export class CustomLogger implements LoggerService {
  private readonly winstonLogger: winston.Logger;

  constructor() {
    this.winstonLogger = winston.createLogger({
      level: 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json(),
      ),
      transports: [
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            winston.format.printf((info) => {
              const store = traceStorage.getStore();
              const dd = {
                taceId: store?.get('trace_id') || 'no-trace-id',
                'dd.trace_id': store?.get('trace_id') || 'no-trace-id',
                'dd.span_id': store?.get('span_id') || 'no-span-id',
                service: 'backend-lol',
                env: process.env.NODE_ENV || 'development',
                context: info.context || 'App',
              };

              Object.assign(info, dd);
              // For local console reading
              const traceColor = `\x1b[34m[Trace: ${dd.taceId || 'none'}]\x1b[0m`;
              return `${info.timestamp as string} ${info.level}: [${info.context as any}] ${traceColor} ${info.message as any}`;
            }),
          ),
        }),
      ],
    });
  }

  log(message: any, context?: string) {
    this.winstonLogger.info(message, { context });
  }

  error(message: any, stack?: string, context?: string) {
    this.winstonLogger.error(message, { stack, context });
  }

  warn(message: any, context?: string) {
    this.winstonLogger.warn(message, { context });
  }

  debug(message: any, context?: string) {
    this.winstonLogger.debug(message, { context });
  }
}
