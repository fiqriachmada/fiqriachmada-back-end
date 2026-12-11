"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class blogs extends Model {
    static associate(models) {
      this.hasMany(models.blog_images, {
        as: "imageData",
        foreignKey: "blogId",
      });
    }
  }
  blogs.init(
    {
      id: { type: DataTypes.STRING, primaryKey: true },
      title: DataTypes.STRING,
      slug: DataTypes.STRING,
      excerpt: DataTypes.TEXT,
      content: DataTypes.TEXT("long"),
      coverImage: { type: DataTypes.STRING, field: "cover_image" },
      status: DataTypes.ENUM("DRAFT", "PUBLISHED"),
      authorId: { type: DataTypes.STRING, field: "author_id" },
      lastEditedById: { type: DataTypes.STRING, field: "last_edited_by_id" },
      publishedAt: { type: DataTypes.DATE, field: "published_at" },

      createdAt: { type: DataTypes.DATE, field: "created_at" },
      updatedAt: { type: DataTypes.DATE, field: "updated_at" },
    },
    {
      sequelize,
      modelName: "blogs",
    }
  );
  return blogs;
};
