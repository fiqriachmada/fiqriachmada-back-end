"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class work_images extends Model {
    static associate(models) {
      this.belongsTo(models.works, {
        foreignKey: "workId",
        as: "work",
      });
    }
  }
  work_images.init(
    {
      id: { type: DataTypes.STRING, primaryKey: true },
      workId: { type: DataTypes.STRING, field: "work_id" },
      imageUrl: { type: DataTypes.STRING, field: "image_url" },
      // ImageKit fileId
      imageId: { type: DataTypes.STRING, field: "image_id" },

      createdAt: { type: DataTypes.DATE, field: "created_at" },
      updatedAt: { type: DataTypes.DATE, field: "updated_at" },
    },
    {
      sequelize,
      modelName: "work_images",
    }
  );
  return work_images;
};
