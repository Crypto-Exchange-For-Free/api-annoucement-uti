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
export class AdminMiddleware implements NestMiddleware {
  constructor(
    @Inject(SEQUELIZE_BARONG) private readonly barongDb: BarongDatabase,
  ) {}
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async use(req: Request, _res: Response, next: NextFunction) {
    const user = await this.barongDb.Users.findOne({
      where: {
        uid: req.session.uid,
      },
    });

    if (user.role !== 'superadmin') {
      throw new UnprocessableEntityException('Account is not admin');
    }

    next();
  }
}
