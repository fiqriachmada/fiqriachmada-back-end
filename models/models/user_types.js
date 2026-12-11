"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class user_types extends Model {}
  user_types.init(
    {
      id: { type: DataTypes.STRING, primaryKey: true },
      code: DataTypes.STRING,
      name: DataTypes.STRING,

      createdAt: { type: DataTypes.DATE, field: "created_at" },
      updatedAt: { type: DataTypes.DATE, field: "updated_at" },
    },
    {
      sequelize,
      modelName: "user_types",
    }
  );
  return user_types;
};
