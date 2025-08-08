import { Inject, Injectable } from '@nestjs/common';
import { SEQUELIZE_ANNOUNCEMENT } from 'constants/index';
import { AnnouncementDatabase } from 'modules/database/announcement';

@Injectable()
export class AdminBannerService {
  constructor(
    @Inject(SEQUELIZE_ANNOUNCEMENT)
    private readonly announcementDb: AnnouncementDatabase,
  ) {}

  async findAll() {
    const banners = await this.announcementDb.articles.findAll({
      attributes: ['id', 'headline', 'photo_url', 'show_banner', 'created_at'],
      order: [['created_at', 'DESC']],
    });
    return {
      list: banners,
    };
  }

  updateShowBanner(id: number, show: boolean) {
    return this.announcementDb.articles.update(
      { show_banner: show },
      { where: { id: id } },
    );
  }
}
