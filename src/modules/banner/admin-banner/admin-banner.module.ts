import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { AdminBannerService } from './admin-banner.service';
import { AdminBannerController } from './admin-banner.controller';
import { AdminMiddleware } from 'modules/middlewares/admin.middleware';

@Module({
  controllers: [AdminBannerController],
  providers: [AdminBannerService]
})
export class AdminBannerModule {
  configure(consumer: MiddlewareConsumer) {
    if (process.env.NODE_ENV !== 'development') {
      consumer
        .apply(AdminMiddleware)
        .forRoutes(
          { path: 'admin/banner/*', method: RequestMethod.DELETE },
          { path: 'admin/banner/*', method: RequestMethod.GET },
          { path: 'admin/banner/*', method: RequestMethod.PATCH },
          { path: 'admin/banner/*', method: RequestMethod.POST },
        );
    }
  }
}
