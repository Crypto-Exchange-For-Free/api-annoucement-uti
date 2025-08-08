import type { Sequelize } from 'sequelize';
import { Users } from './users';
import type { UsersAttributes, UsersCreationAttributes } from './users';

export { Users };

export type { UsersAttributes, UsersCreationAttributes };

export function initModels(sequelize: Sequelize) {
  Users.initModel(sequelize);

  return {
    Users: Users,
  };
}
