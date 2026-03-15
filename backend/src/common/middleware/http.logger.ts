import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class HttpLoggerMiddleware implements NestMiddleware {
  private logger = new Logger('HTTP');

  use(request: Request, response: Response, next: NextFunction): void {
    this.logger.log(
      `Incoming request: ${request.method} ${request.originalUrl}`,
    );
    const { method, originalUrl } = request;

    response.on('finish', () => {
      const { statusCode } = response;
      this.logger.log(`${method} - ${originalUrl} ${statusCode}`);
    });

    next();
  }
}
