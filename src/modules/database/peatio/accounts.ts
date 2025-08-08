import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface AccountsAttributes {
  memberId: number;
  currencyId: string;
  balance: number;
  locked: number;
  createdAt: Date;
  updatedAt: Date;
}

export type AccountsPk = 'memberId' | 'currencyId';
export type AccountsId = Accounts[AccountsPk];
export type AccountsOptionalAttributes =
  | 'memberId'
  | 'currencyId'
  | 'balance'
  | 'locked';
export type AccountsCreationAttributes = Optional<
  AccountsAttributes,
  AccountsOptionalAttributes
>;

export class Accounts
  extends Model<AccountsAttributes, AccountsCreationAttributes>
  implements AccountsAttributes
{
  memberId!: number;
  currencyId!: string;
  balance!: number;
  locked!: number;
  createdAt!: Date;
  updatedAt!: Date;

  static initModel(sequelize: Sequelize.Sequelize): typeof Accounts {
    Accounts.init(
      {
        memberId: {
          type: DataTypes.BIGINT,
          allowNull: false,
          primaryKey: true,
          field: 'member_id',
        },
        currencyId: {
          type: DataTypes.STRING(10),
          allowNull: false,
          primaryKey: true,
          field: 'currency_id',
        },
        balance: {
          type: DataTypes.DECIMAL(34, 18),
          allowNull: false,
          defaultValue: 0.0,
        },
        locked: {
          type: DataTypes.DECIMAL(34, 18),
          allowNull: false,
          defaultValue: 0.0,
        },
        createdAt: {
          type: DataTypes.DATE,
          allowNull: false,
          field: 'created_at',
        },
        updatedAt: {
          type: DataTypes.DATE,
          allowNull: false,
          field: 'updated_at',
        },
      },
      {
        sequelize,
        tableName: 'accounts',
        timestamps: false,
        indexes: [
          {
            name: 'PRIMARY',
            unique: true,
            using: 'BTREE',
            fields: [{ name: 'currency_id' }, { name: 'member_id' }],
          },
          {
            name: 'index_accounts_on_currency_id_and_member_id',
            unique: true,
            using: 'BTREE',
            fields: [{ name: 'currency_id' }, { name: 'member_id' }],
          },
          {
            name: 'index_accounts_on_member_id',
            using: 'BTREE',
            fields: [{ name: 'member_id' }],
          },
        ],
      },
    );
    return Accounts;
  }
}
