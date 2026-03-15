import { Global, Module } from '@nestjs/common';
import { CustomLogger } from './custom-logger.service';

@Global() // Makes it available everywhere without re-importing
@Module({
  providers: [CustomLogger],
  exports: [CustomLogger],
})
export class LoggerModule {}
