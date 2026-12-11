"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class user_images extends Model {}
  user_images.init(
    {
      id: { type: DataTypes.STRING, primaryKey: true },
      userId: { type: DataTypes.STRING, field: "user_id" },
      imageUrl: { type: DataTypes.STRING, field: "image_url" },
      // ImageKit fileId
      imageId: { type: DataTypes.STRING, field: "image_id" },

      createdAt: { type: DataTypes.DATE, field: "created_at" },
      updatedAt: { type: DataTypes.DATE, field: "updated_at" },
    },
    {
      sequelize,
      modelName: "user_images",
    }
  );
  return user_images;
};
