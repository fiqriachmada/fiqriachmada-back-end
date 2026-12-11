"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class user_usernames extends Model {}
  user_usernames.init(
    {
      id: { type: DataTypes.STRING, primaryKey: true },
      userId: { type: DataTypes.STRING, field: "user_id" },
      username: DataTypes.STRING,
      isCurrent: { type: DataTypes.BOOLEAN, field: "is_current" },

      createdAt: { type: DataTypes.DATE, field: "created_at" },
      updatedAt: { type: DataTypes.DATE, field: "updated_at" },
    },
    {
      sequelize,
      modelName: "user_usernames",
    }
  );
  return user_usernames;
};
