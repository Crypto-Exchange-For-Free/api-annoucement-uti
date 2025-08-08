import { SEQUELIZE_ANNOUNCEMENT } from 'constants/index';
import { Inject, Injectable } from '@nestjs/common';
import { AnnouncementDatabase } from 'modules/database/announcement';
import { CacheService } from 'shared/services/cache.service';

const CACHE_KEY = 'article';

@Injectable()
export class PublicArticleService {
  constructor(
    @Inject(SEQUELIZE_ANNOUNCEMENT)
    private readonly announcementDb: AnnouncementDatabase,
    private cacheService: CacheService = new CacheService('article'),
  ) {}

  async findAll() {
    const cachedData = await this.cacheService.get(CACHE_KEY);

    if (!cachedData) {
      const articles = await this.announcementDb.articles.findAll({
        where: { state: 1 },
        order: [['created_at', 'DESC']],
      });

      await this.cacheService.set(CACHE_KEY, articles, 30 * 60); // catch for 30 minutes

      return articles;
    }

    return cachedData;
  }

  async findOne(id: number) {
    let cachedData = await this.cacheService.get(CACHE_KEY);

    if (!cachedData) {
      const articles = await this.announcementDb.articles.findAll({
        where: { state: 1 },
        order: [['created_at', 'DESC']],
      });

      await this.cacheService.set(CACHE_KEY, articles, 30 * 60); // catch for 30 minutes

      cachedData = articles;
    }

    const article = cachedData.find((item) => item.id === id);

    return article;
  }

  async findByCategory(category: string) {
    const cachedData = await this.cacheService.get(`${CACHE_KEY}_${category}`);

    if (!cachedData) {
      const articles = await this.announcementDb.articles.findAll({
        where: { state: 1, category },
        order: [['created_at', 'DESC']],
      });

      await this.cacheService.set(
        `${CACHE_KEY}_${category}`,
        articles,
        30 * 60,
      );

      return articles;
    }

    return cachedData;
  }
}
