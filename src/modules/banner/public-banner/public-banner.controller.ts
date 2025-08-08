import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { PublicBannerService } from './public-banner.service';
import { CacheService } from 'shared/services/cache.service';
const CACHE_KEY = 'banner';

@ApiTags('Banner')
@Controller('public/banner')
export class PublicBannerController {
  constructor(
    private readonly publicBannerService: PublicBannerService,
    private cacheService: CacheService = new CacheService('banner'),
  ) {}

  @ApiQuery({
    name: 'removeCache',
    required: false,
    type: String,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
  })
  @Get('list')
  async findAll(
    @Query('removeCache') removeCache: string,
    @Query('limit') limit: number,
  ) {
    const loadedFromCache: string = await this.cacheService.get(CACHE_KEY);

    if (removeCache === 'true' || !loadedFromCache) {
      const articles = await this.publicBannerService.findAll(limit);

      await this.cacheService.set(CACHE_KEY, articles, 30 * 60); // catch for 30 minutes

      return articles;
    }

    return loadedFromCache;
  }
}
