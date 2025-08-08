import { Sequelize } from 'sequelize';
import { initModels } from './init-models';

export type AnnouncementDatabase = ReturnType<typeof initModels> & { seq: Sequelize };
export * from './init-models';
