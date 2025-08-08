import { Inject, Injectable, Logger } from '@nestjs/common';
import { AnnouncementDatabase } from 'modules/database/announcement';
import { PeatioDatabase } from 'modules/database/peatio';
import { SEQUELIZE_ANNOUNCEMENT, SEQUELIZE_PEATIO } from 'constants/index';

@Injectable()
export class WithdrawsService {
  private readonly logger = new Logger(WithdrawsService.name);

  constructor(
    @Inject(SEQUELIZE_ANNOUNCEMENT)
    private readonly mntDb: AnnouncementDatabase,
    @Inject(SEQUELIZE_PEATIO) private readonly peatioDb: PeatioDatabase,
  ) {}
}
