"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class projects extends Model {
    static associate(models) {
      this.hasMany(models.project_images, {
        as: "imageData",
        foreignKey: "projectId",
      });
    }
  }
  projects.init(
    {
      id: { type: DataTypes.STRING, primaryKey: true },
      title: DataTypes.STRING,
      description: DataTypes.TEXT,
      isActive: { type: DataTypes.BOOLEAN, field: "is_active" },

      createdAt: { type: DataTypes.DATE, field: "created_at" },
      updatedAt: { type: DataTypes.DATE, field: "updated_at" },
    },
    {
      sequelize,
      modelName: "projects",
    }
  );
  return projects;
};
