import { Inject, Injectable } from '@nestjs/common';
import { SEQUELIZE_ANNOUNCEMENT } from 'constants/index';
import { AnnouncementDatabase } from 'modules/database/announcement';

@Injectable()
export class PublicBannerService {
  constructor(
    @Inject(SEQUELIZE_ANNOUNCEMENT)
    private readonly announcementDb: AnnouncementDatabase,
  ) {}

  findAll(limit: number) {
    return this.announcementDb.articles.findAll({
      where: { state: 1, show_banner: 1 },
      limit: Number(limit) || 12,
      order: [['created_at', 'DESC']],
      attributes: ['id', 'headline', 'photo_url', 'thumbnail_url', 'created_at', 'updated_at'],
    });
  }
}
