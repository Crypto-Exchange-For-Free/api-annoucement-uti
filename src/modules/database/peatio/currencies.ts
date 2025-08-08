import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface CurrenciesAttributes {
  id: string;
  name?: string;
  description?: string;
  homepage?: string;
  blockchainKey?: string;
  parentId?: string;
  type: string;
  depositFee: number;
  minDepositAmount: number;
  minCollectionAmount: number;
  withdrawFee: number;
  minWithdrawAmount: number;
  withdrawLimit24H: number;
  withdrawLimit72H: number;
  position: number;
  options?: object;
  visible: number;
  depositEnabled: number;
  withdrawalEnabled: number;
  baseFactor: number;
  precision: number;
  iconUrl?: string;
  price: number;
  createdAt: Date;
  updatedAt: Date;
}

export type CurrenciesPk = 'id';
export type CurrenciesId = Currencies[CurrenciesPk];
export type CurrenciesOptionalAttributes =
  | 'id'
  | 'name'
  | 'description'
  | 'homepage'
  | 'blockchainKey'
  | 'parentId'
  | 'type'
  | 'depositFee'
  | 'minDepositAmount'
  | 'minCollectionAmount'
  | 'withdrawFee'
  | 'minWithdrawAmount'
  | 'withdrawLimit24H'
  | 'withdrawLimit72H'
  | 'options'
  | 'visible'
  | 'depositEnabled'
  | 'withdrawalEnabled'
  | 'baseFactor'
  | 'precision'
  | 'iconUrl'
  | 'price';
export type CurrenciesCreationAttributes = Optional<
  CurrenciesAttributes,
  CurrenciesOptionalAttributes
>;

export class Currencies
  extends Model<CurrenciesAttributes, CurrenciesCreationAttributes>
  implements CurrenciesAttributes
{
  id!: string;
  name?: string;
  description?: string;
  homepage?: string;
  blockchainKey?: string;
  parentId?: string;
  type!: string;
  depositFee!: number;
  minDepositAmount!: number;
  minCollectionAmount!: number;
  withdrawFee!: number;
  minWithdrawAmount!: number;
  withdrawLimit24H!: number;
  withdrawLimit72H!: number;
  position!: number;
  options?: object;
  visible!: number;
  depositEnabled!: number;
  withdrawalEnabled!: number;
  baseFactor!: number;
  precision!: number;
  iconUrl?: string;
  price!: number;
  createdAt!: Date;
  updatedAt!: Date;

  static initModel(sequelize: Sequelize.Sequelize): typeof Currencies {
    Currencies.init(
      {
        id: {
          type: DataTypes.STRING(10),
          allowNull: false,
          primaryKey: true,
        },
        name: {
          type: DataTypes.STRING(255),
          allowNull: true,
        },
        description: {
          type: DataTypes.TEXT,
          allowNull: true,
        },
        homepage: {
          type: DataTypes.STRING(255),
          allowNull: true,
        },
        blockchainKey: {
          type: DataTypes.STRING(32),
          allowNull: true,
          field: 'blockchain_key',
        },
        parentId: {
          type: DataTypes.STRING(255),
          allowNull: true,
          field: 'parent_id',
        },
        type: {
          type: DataTypes.STRING(30),
          allowNull: false,
          defaultValue: 'coin',
        },
        depositFee: {
          type: DataTypes.DECIMAL(34, 18),
          allowNull: false,
          defaultValue: 0.0,
          field: 'deposit_fee',
        },
        minDepositAmount: {
          type: DataTypes.DECIMAL(34, 18),
          allowNull: false,
          defaultValue: 0.0,
          field: 'min_deposit_amount',
        },
        minCollectionAmount: {
          type: DataTypes.DECIMAL(34, 18),
          allowNull: false,
          defaultValue: 0.0,
          field: 'min_collection_amount',
        },
        withdrawFee: {
          type: DataTypes.DECIMAL(34, 18),
          allowNull: false,
          defaultValue: 0.0,
          field: 'withdraw_fee',
        },
        minWithdrawAmount: {
          type: DataTypes.DECIMAL(34, 18),
          allowNull: false,
          defaultValue: 0.0,
          field: 'min_withdraw_amount',
        },
        withdrawLimit24H: {
          type: DataTypes.DECIMAL(34, 18),
          allowNull: false,
          defaultValue: 0.0,
          field: 'withdraw_limit_24h',
        },
        withdrawLimit72H: {
          type: DataTypes.DECIMAL(34, 18),
          allowNull: false,
          defaultValue: 0.0,
          field: 'withdraw_limit_72h',
        },
        position: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        options: {
          type: DataTypes.JSON,
          allowNull: true,
        },
        visible: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: 1,
        },
        depositEnabled: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: 1,
          field: 'deposit_enabled',
        },
        withdrawalEnabled: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: 1,
          field: 'withdrawal_enabled',
        },
        baseFactor: {
          type: DataTypes.BIGINT,
          allowNull: false,
          defaultValue: 1,
          field: 'base_factor',
        },
        precision: {
          type: DataTypes.TINYINT,
          allowNull: false,
          defaultValue: 8,
        },
        iconUrl: {
          type: DataTypes.STRING(255),
          allowNull: true,
          field: 'icon_url',
        },
        price: {
          type: DataTypes.DECIMAL(32, 16),
          allowNull: false,
          defaultValue: 1.0,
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
        tableName: 'currencies',
        timestamps: false,
        indexes: [
          {
            name: 'PRIMARY',
            unique: true,
            using: 'BTREE',
            fields: [{ name: 'id' }],
          },
          {
            name: 'index_currencies_on_visible',
            using: 'BTREE',
            fields: [{ name: 'visible' }],
          },
          {
            name: 'index_currencies_on_position',
            using: 'BTREE',
            fields: [{ name: 'position' }],
          },
          {
            name: 'index_currencies_on_parent_id',
            using: 'BTREE',
            fields: [{ name: 'parent_id' }],
          },
        ],
      },
    );
    return Currencies;
  }
}
