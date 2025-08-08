import { Sequelize } from 'sequelize';
import { initModels } from './init-models';

export type PeatioDatabase = ReturnType<typeof initModels> & { seq: Sequelize };
export * from './init-models';
