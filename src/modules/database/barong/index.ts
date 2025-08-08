import { Sequelize } from 'sequelize';
import { initModels } from './init-models';

export type BarongDatabase = ReturnType<typeof initModels> & { seq: Sequelize };
export * from './init-models';
