import {
  CacheModule,
  Logger,
  MiddlewareConsumer,
  Module,
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { DatabaseModule } from 'modules/database/database.module';
import { AuthMiddleware } from 'modules/middlewares/auth.middleware';
import { TotpModule } from 'modules/totp/totp.module';
import { WithdrawsModule } from 'modules/withdraws/withdraws.module';
import { AdminArticleModule } from './modules/article/admin-article/admin-article.module';
import { PublicArticleModule } from './modules/article/public-article/public-article.module';
import { PublicBannerModule } from './modules/banner/public-banner/public-banner.module';
import { AdminBannerModule } from './modules/banner/admin-banner/admin-banner.module';

@Module({
  imports: [
    CacheModule.register({
      isGlobal: true,
    }),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ScheduleModule.forRoot(),
    DatabaseModule,
    TotpModule,
    WithdrawsModule,
    AdminArticleModule,
    PublicArticleModule,
    PublicBannerModule,
    AdminBannerModule,
  ],
  controllers: [],
  providers: [Logger],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    if (process.env.NODE_ENV === 'production') {
      consumer.apply(AuthMiddleware).forRoutes('admin', 'private');
    }
  }
}
