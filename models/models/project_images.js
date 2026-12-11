"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class project_images extends Model {}
  project_images.init(
    {
      id: { type: DataTypes.STRING, primaryKey: true },
      projectId: { type: DataTypes.STRING, field: "project_id" },
      imageUrl: { type: DataTypes.STRING, field: "image_url" },
      isBanner: { type: DataTypes.BOOLEAN, field: "is_banner" },

      createdAt: { type: DataTypes.DATE, field: "created_at" },
      updatedAt: { type: DataTypes.DATE, field: "updated_at" },
    },
    {
      sequelize,
      modelName: "project_images",
    }
  );
  return project_images;
};
