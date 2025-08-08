import { CACHE_MANAGER, Inject, Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';

@Injectable()
export class CacheService {
  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}

  async set(cacheKey: string, value: any, cacheTime: number) {
    return this.cacheManager.set(cacheKey, value, cacheTime);
  }

  async get(cacheKey: string) {
    return this.cacheManager.get<any>(cacheKey);
  }

  async delete(cacheKey: string) {
    return this.cacheManager.del(cacheKey);
  }
}
