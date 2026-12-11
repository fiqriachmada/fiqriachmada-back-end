"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class works extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here

      works.hasMany(models.work_images, { as: "imageData", foreignKey: "workId" });
    }
  }
  works.init(
    {
      id: { type: DataTypes.STRING, primaryKey: true },
      name: { type: DataTypes.STRING },
      position: DataTypes.STRING,
      workStatusId: { type: DataTypes.STRING, field: "work_status_id" },
      description: DataTypes.STRING,
      url: DataTypes.STRING,
      startDate: { type: DataTypes.DATE, field: "start_date" },
      endDate: { type: DataTypes.DATE, field: "end_date" },
      isActive: { type: DataTypes.BOOLEAN, field: "is_active" },
      sortOrder: { type: DataTypes.INTEGER, field: "sort_order" },
      isShow: { type: DataTypes.BOOLEAN, field: "is_show" },
      imageId: { type: DataTypes.STRING, field: "image_id" },

      createdAt: { type: DataTypes.DATE, field: "created_at" },
      updatedAt: { type: DataTypes.DATE, field: "updated_at" },
    },
    {
      sequelize,
      modelName: "works",
    }
  );
  return works;
};
