import { Module } from '@nestjs/common';
import { PublicBannerService } from './public-banner.service';
import { PublicBannerController } from './public-banner.controller';
import { CacheService } from 'shared/services/cache.service';

@Module({
  controllers: [PublicBannerController],
  providers: [PublicBannerService, CacheService],
})
export class PublicBannerModule {}
