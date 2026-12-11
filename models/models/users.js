"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class users extends Model {
    static associate(models) {
      this.belongsTo(models.user_types, {
        foreignKey: "userTypeId",
        as: "userType",
      });
    }
  }
  users.init(
    {
      id: { type: DataTypes.STRING, primaryKey: true },
      firstName: { type: DataTypes.STRING, field: "first_name" },
      lastName: { type: DataTypes.STRING, field: "last_name" },
      email: DataTypes.STRING,
      password: DataTypes.STRING,
      username: DataTypes.STRING,
      userTypeId: { type: DataTypes.STRING, field: "user_type_id" },
      loginTypeId: { type: DataTypes.STRING, field: "login_type_id" },
      isActive: { type: DataTypes.BOOLEAN, field: "is_active" },
      createdAt: { type: DataTypes.DATE, field: "created_at" },
      updatedAt: { type: DataTypes.DATE, field: "updated_at" },
    },
    {
      sequelize,
      modelName: "users",
    }
  );
  return users;
};
