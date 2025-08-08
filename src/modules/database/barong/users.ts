import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface UsersAttributes {
  id: number;
  uid: string;
  username?: string;
  email: string;
  passwordDigest: string;
  role: string;
  data?: string;
  level: number;
  otp?: number;
  state: string;
  referralId?: number;
  createdAt: Date;
  updatedAt: Date;
}

export type UsersPk = 'id';
export type UsersId = Users[UsersPk];
export type UsersOptionalAttributes =
  | 'id'
  | 'username'
  | 'role'
  | 'data'
  | 'level'
  | 'otp'
  | 'state'
  | 'referralId';
export type UsersCreationAttributes = Optional<
  UsersAttributes,
  UsersOptionalAttributes
>;

export class Users
  extends Model<UsersAttributes, UsersCreationAttributes>
  implements UsersAttributes
{
  id!: number;
  uid!: string;
  username?: string;
  email!: string;
  passwordDigest!: string;
  role!: string;
  data?: string;
  level!: number;
  otp?: number;
  state!: string;
  referralId?: number;
  createdAt!: Date;
  updatedAt!: Date;

  static initModel(sequelize: Sequelize.Sequelize): typeof Users {
    Users.init(
      {
        id: {
          autoIncrement: true,
          type: DataTypes.BIGINT,
          allowNull: false,
          primaryKey: true,
        },
        uid: {
          type: DataTypes.STRING(255),
          allowNull: false,
          unique: 'index_users_on_uid',
        },
        username: {
          type: DataTypes.STRING(255),
          allowNull: true,
          unique: 'index_users_on_username',
        },
        email: {
          type: DataTypes.STRING(255),
          allowNull: false,
          unique: 'index_users_on_email',
        },
        passwordDigest: {
          type: DataTypes.STRING(255),
          allowNull: false,
          field: 'password_digest',
        },
        role: {
          type: DataTypes.STRING(255),
          allowNull: false,
          defaultValue: 'member',
        },
        data: {
          type: DataTypes.TEXT,
          allowNull: true,
        },
        level: {
          type: DataTypes.INTEGER,
          allowNull: false,
          defaultValue: 0,
        },
        otp: {
          type: DataTypes.BOOLEAN,
          allowNull: true,
          defaultValue: 0,
        },
        state: {
          type: DataTypes.STRING(255),
          allowNull: false,
          defaultValue: 'pending',
        },
        referralId: {
          type: DataTypes.BIGINT,
          allowNull: true,
          field: 'referral_id',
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
        tableName: 'users',
        timestamps: false,
        indexes: [
          {
            name: 'PRIMARY',
            unique: true,
            using: 'BTREE',
            fields: [{ name: 'id' }],
          },
          {
            name: 'index_users_on_uid',
            unique: true,
            using: 'BTREE',
            fields: [{ name: 'uid' }],
          },
          {
            name: 'index_users_on_email',
            unique: true,
            using: 'BTREE',
            fields: [{ name: 'email' }],
          },
          {
            name: 'index_users_on_username',
            unique: true,
            using: 'BTREE',
            fields: [{ name: 'username' }],
          },
        ],
      },
    );
    return Users;
  }
}
