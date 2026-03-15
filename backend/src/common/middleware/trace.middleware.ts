import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { randomBytes } from 'crypto'; // Built-in
import { traceStorage } from '../logger/trace.storage';

@Injectable()
export class TraceMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log(`headers`, req.headers);
    const traceId =
      req.headers['x-trace-id']?.toString() ||
      req.headers['trace_id']?.toString() ||
      randomBytes(16).toString('hex');

    const spanId =
      req.headers['x-span-id']?.toString() ||
      req.headers['span_id'] ||
      randomBytes(8).toString('hex');

    // Store the trace ID in the AsyncLocalStorage
    const store = new Map();
    store.set('trace_id', traceId);
    store.set('span_id', spanId);

    // Run the rest of the request inside this context
    traceStorage.run(store, () => {
      // Add it to response header so the client can reference it
      res.setHeader('x-trace-id', traceId);
      res.setHeader('x-span-id', spanId);
      next();
    });
  }
}
