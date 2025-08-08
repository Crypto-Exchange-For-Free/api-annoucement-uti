import { Module } from '@nestjs/common';
import { PublicArticleService } from './public-article.service';
import { PublicArticleController } from './public-article.controller';
import { CacheService } from 'shared/services/cache.service';

@Module({
  controllers: [PublicArticleController],
  providers: [PublicArticleService, CacheService],
})
export class PublicArticleModule {}
