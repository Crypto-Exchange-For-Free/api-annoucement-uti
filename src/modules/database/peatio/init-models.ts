import type { Sequelize } from 'sequelize';
import { Accounts } from './accounts';
import type {
  AccountsAttributes,
  AccountsCreationAttributes,
} from './accounts';
import { Currencies } from './currencies';
import type {
  CurrenciesAttributes,
  CurrenciesCreationAttributes,
} from './currencies';
import { Members } from './members';
import type { MembersAttributes, MembersCreationAttributes } from './members';

export { Accounts, Currencies, Members };

export type {
  AccountsAttributes,
  AccountsCreationAttributes,
  CurrenciesAttributes,
  CurrenciesCreationAttributes,
  MembersAttributes,
  MembersCreationAttributes,
};

export function initModels(sequelize: Sequelize) {
  Accounts.initModel(sequelize);
  Currencies.initModel(sequelize);
  Members.initModel(sequelize);

  return {
    Accounts: Accounts,
    Currencies: Currencies,
    Members: Members,
  };
}
