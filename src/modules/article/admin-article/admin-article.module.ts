import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { AdminArticleService } from './admin-article.service';
import { AdminArticleController } from './admin-article.controller';
import { AdminMiddleware } from 'modules/middlewares/admin.middleware';

@Module({
  controllers: [AdminArticleController],
  providers: [AdminArticleService],
})
export class AdminArticleModule {
  configure(consumer: MiddlewareConsumer) {
    if (process.env.NODE_ENV !== 'development') {
      consumer
        .apply(AdminMiddleware)
        .forRoutes(
          { path: 'admin/article/*', method: RequestMethod.DELETE },
          { path: 'admin/article/*', method: RequestMethod.GET },
          { path: 'admin/article/*', method: RequestMethod.PATCH },
          { path: 'admin/article/*', method: RequestMethod.POST },
        );
    }
  }
}
