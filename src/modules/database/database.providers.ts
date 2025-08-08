import { Provider } from '@nestjs/common';
import cls from 'cls-hooked';
import config from 'config';
import {
  SEQUELIZE_BARONG,
  SEQUELIZE_ANNOUNCEMENT,
  SEQUELIZE_PEATIO,
} from 'constants/index';
import { logQuery } from 'logger';
import { Options, Sequelize } from 'sequelize';
import { initModels as initModelsBarong } from './barong/init-models';
import { initModels as initModelsAnnouncement, AnnouncementDatabase } from './announcement';
import { initModels as initModelsPeatio, PeatioDatabase } from './peatio';
import { BarongDatabase } from './barong';
const namespace = cls.createNamespace('own-namespace');
Sequelize.useCLS(namespace);

const isProd = config.get<string>('env') !== 'development';

export const databaseProviders: Provider[] = [
  {
    provide: SEQUELIZE_ANNOUNCEMENT,
    useFactory: async (): Promise<AnnouncementDatabase> => {
      const sequelizeOption: Options = {
        logging: isProd ? false : logQuery,
        database: SEQUELIZE_ANNOUNCEMENT.split('-')[1],
        username: config.get('database.user'),
        password: config.get('database.password'),
        host: config.get('database.host'),
        port: config.get('database.port') || 3306,
        dialect: config.get('database.dialect'),
      };
      const sequelize = new Sequelize(sequelizeOption);
      const kycDb = initModelsAnnouncement(sequelize);
      return { seq: sequelize, ...kycDb };
    },
  },
  {
    provide: SEQUELIZE_PEATIO,
    useFactory: async (): Promise<PeatioDatabase> => {
      const sequelizeOption: Options = {
        logging: isProd ? false : logQuery,
        database: SEQUELIZE_PEATIO.split('-')[1],
        username: config.get('database.user'),
        password: config.get('database.password'),
        host: config.get('database.host'),
        port: config.get('database.port') || 3306,
        dialect: config.get('database.dialect'),
      };
      const sequelize = new Sequelize(sequelizeOption);
      const peatioDb = initModelsPeatio(sequelize);

      return { seq: sequelize, ...peatioDb };
    },
  },
  {
    provide: SEQUELIZE_BARONG,
    useFactory: async (): Promise<BarongDatabase> => {
      const sequelizeOption: Options = {
        logging: isProd ? false : logQuery,
        database: SEQUELIZE_BARONG.split('-')[1],
        username: config.get('database.user'),
        password: config.get('database.password'),
        host: config.get('database.host'),
        port: config.get('database.port') || 3306,
        dialect: config.get('database.dialect'),
      };
      const sequelize = new Sequelize(sequelizeOption);
      const barongDb = initModelsBarong(sequelize);

      return { seq: sequelize, ...barongDb };
    },
  },
];
