import { Global, Module } from '@nestjs/common';
import { TotpController } from './totp.controller';
import { TotpService } from './totp.service';

@Global()
@Module({
  providers: [TotpService],
  controllers: [TotpController],
  exports: [TotpService],
})
export class TotpModule {}
