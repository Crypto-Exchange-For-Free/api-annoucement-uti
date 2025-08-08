import {
  Inject,
  Injectable,
  NestMiddleware,
  UnprocessableEntityException,
} from '@nestjs/common';
import { SEQUELIZE_BARONG } from 'constants/index';
import { NextFunction, Request, Response } from 'express';
import { BarongDatabase } from 'modules/database/barong';

@Injectable()
export class TwoFactorMiddleware implements NestMiddleware {
  constructor(
    @Inject(SEQUELIZE_BARONG) private readonly barongDb: BarongDatabase,
  ) {}
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async use(req: Request, _res: Response, next: NextFunction) {
    const users = await this.barongDb.Users.findOne({
      where: {
        uid: req.session.uid,
      },
    });

    if (!users.otp) {
      throw new UnprocessableEntityException('Account has not enabled 2FA');
    }

    next();
  }
}
