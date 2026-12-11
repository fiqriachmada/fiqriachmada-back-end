"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class blog_images extends Model {}
  blog_images.init(
    {
      id: { type: DataTypes.STRING, primaryKey: true },
      blogId: { type: DataTypes.STRING, field: "blog_id" },
      imageUrl: { type: DataTypes.STRING, field: "image_url" },
      caption: DataTypes.STRING,

      createdAt: { type: DataTypes.DATE, field: "created_at" },
      updatedAt: { type: DataTypes.DATE, field: "updated_at" },
    },
    {
      sequelize,
      modelName: "blog_images",
    }
  );
  return blog_images;
};
