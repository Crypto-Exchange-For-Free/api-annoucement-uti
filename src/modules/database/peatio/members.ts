import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';

export interface MembersAttributes {
  id: number;
  uid: string;
  email: string;
  level: number;
  role: string;
  group: string;
  state: string;
  createdAt: Date;
  updatedAt: Date;
  username?: string;
}

export type MembersPk = 'id';
export type MembersId = Members[MembersPk];
export type MembersOptionalAttributes = 'id' | 'group' | 'username';
export type MembersCreationAttributes = Optional<
  MembersAttributes,
  MembersOptionalAttributes
>;

export class Members
  extends Model<MembersAttributes, MembersCreationAttributes>
  implements MembersAttributes
{
  id!: number;
  uid!: string;
  email!: string;
  level!: number;
  role!: string;
  group!: string;
  state!: string;
  createdAt!: Date;
  updatedAt!: Date;
  username?: string;

  static initModel(sequelize: Sequelize.Sequelize): typeof Members {
    Members.init(
      {
        id: {
          autoIncrement: true,
          type: DataTypes.BIGINT,
          allowNull: false,
          primaryKey: true,
        },
        uid: {
          type: DataTypes.STRING(32),
          allowNull: false,
          unique: 'index_members_on_uid',
        },
        email: {
          type: DataTypes.STRING(255),
          allowNull: false,
          unique: 'index_members_on_email',
        },
        level: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        role: {
          type: DataTypes.STRING(16),
          allowNull: false,
        },
        group: {
          type: DataTypes.STRING(32),
          allowNull: false,
          defaultValue: 'vip-0',
        },
        state: {
          type: DataTypes.STRING(16),
          allowNull: false,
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
        username: {
          type: DataTypes.STRING(255),
          allowNull: true,
          unique: 'index_members_on_username',
        },
      },
      {
        sequelize,
        tableName: 'members',
        timestamps: false,
        indexes: [
          {
            name: 'PRIMARY',
            unique: true,
            using: 'BTREE',
            fields: [{ name: 'id' }],
          },
          {
            name: 'index_members_on_email',
            unique: true,
            using: 'BTREE',
            fields: [{ name: 'email' }],
          },
          {
            name: 'index_members_on_uid',
            unique: true,
            using: 'BTREE',
            fields: [{ name: 'uid' }],
          },
          {
            name: 'index_members_on_username',
            unique: true,
            using: 'BTREE',
            fields: [{ name: 'username' }],
          },
        ],
      },
    );
    return Members;
  }
}
