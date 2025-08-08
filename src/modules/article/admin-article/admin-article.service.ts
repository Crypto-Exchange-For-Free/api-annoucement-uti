import { SEQUELIZE_ANNOUNCEMENT } from './../../../constants';
import { Inject, Injectable } from '@nestjs/common';
import { CreateAdminArticleDto } from './dto/create-admin-article.dto';
import { UpdateAdminArticleDto } from './dto/update-admin-article.dto';
import { AnnouncementDatabase } from 'modules/database/announcement';

@Injectable()
export class AdminArticleService {
  constructor(
    @Inject(SEQUELIZE_ANNOUNCEMENT)
    private readonly announcementDb: AnnouncementDatabase,
  ) {}

  create(createAdminArticleDto: CreateAdminArticleDto) {
    const { headline, description, state, body, priority, photo_url, tags , category } =
      createAdminArticleDto;
    return this.announcementDb.articles.create({
      headline: headline,
      description: description,
      state: state,
      body: body,
      priority: priority,
      photo_url: photo_url,
      tags: tags,
      show_banner: false,
      created_at: new Date(),
      updated_at: new Date(),
      published_at: new Date(),
      category: category,
    });
  }

  findAll() {
    return this.announcementDb.articles.findAll({
      attributes: ['id', 'headline', 'state', 'created_at', 'photo_url'],
      order: [['created_at', 'DESC']],
    });
  }

  findOne(id: number) {
    return this.announcementDb.articles.findOne({ where: { id: id } });
  }

  update(id: number, updateAdminArticleDto: UpdateAdminArticleDto) {
    const { state, headline, body, description, photo_url, category } =
      updateAdminArticleDto;
    return this.announcementDb.articles.update(
      {
        state: Boolean(state),
        headline: headline,
        body: body,
        description: description,
        photo_url: photo_url,
        category: category,
      },
      { where: { id: id } },
    );
  }

  remove(id: number) {
    return this.announcementDb.articles.destroy({ where: { id: id } });
  }
}
