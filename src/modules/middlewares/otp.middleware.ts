import {
  BadRequestException,
  Injectable,
  NestMiddleware,
  UnprocessableEntityException,
} from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { TotpService } from 'modules/totp/totp.service';
import { isOtpGoogleAuth } from 'utils/otp';

@Injectable()
export class OtpMiddleware implements NestMiddleware {
  constructor(private readonly totpService: TotpService) {}
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async use(req: Request, _res: Response, next: NextFunction) {
    const otp = req.query.otp as string;
    if (!otp) {
      throw new BadRequestException('OTP code is missing');
    }

    if (!isOtpGoogleAuth(otp)) {
      throw new UnprocessableEntityException('OTP code is invalid');
    }

    const totp = await this.totpService.getTotp(req.session.uid);

    if (!totp || totp?.data?.code !== otp) {
      throw new UnprocessableEntityException('OTP code is invalid');
    }

    next();
  }
}
