import path from 'path';
import dotenv from 'dotenv';
dotenv.config();
process.env['NODE_CONFIG_DIR'] = path.join(__dirname, 'configs');

import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import config from 'config';
import { getLoggerOptions } from 'logger';
import { WinstonModule } from 'nest-winston';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from 'app.module';
import { HttpExceptionFilter } from 'http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  app.useLogger(WinstonModule.createLogger(getLoggerOptions()));
  app.setGlobalPrefix(config.get('path_prefix'));
  app.useGlobalFilters(new HttpExceptionFilter());

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Announcement Bank')
    .setDescription('The MN-BANK API description')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup(
    config.get('path_prefix') + '/public/docs',
    app,
    document,
  );

  const logger = app.get(Logger);

  await app.listen(config.get('port'), () => {
    logger.log(`
      ################################################
      🛡️  Server listening on port: ${config.get('port')} 🛡️
      Swagger:  http://localhost:${config.get('port')}${config.get('path_prefix')}/public/docs
      ################################################
    `);
  });
}
bootstrap();
