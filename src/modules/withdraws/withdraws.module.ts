import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { WithdrawsService } from './withdraws.service';
import { WithdrawsController } from './withdraws.controller';
import { OtpMiddleware } from 'modules/middlewares/otp.middleware';
import { TwoFactorMiddleware } from 'modules/middlewares/2fa.middleware';

@Module({
  controllers: [WithdrawsController],
  providers: [WithdrawsService],
})
export class WithdrawsModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(TwoFactorMiddleware, OtpMiddleware)
      .forRoutes({ path: 'private/withdraws/*', method: RequestMethod.POST });
  }
}
