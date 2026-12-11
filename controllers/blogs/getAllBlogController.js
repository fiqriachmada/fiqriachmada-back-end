const db = require("../../models");
const paginate = require("../../configs/paginate");

const getAllBlogController = async (req, res) => {
  try {
    const result = await paginate(db.blogs, { ...req.query, ...req.body }, {
      searchable: ["title", "excerpt"],
      sortable: ["title", "excerpt", "publishedAt", "createdAt", "updatedAt"],
      defaultSort: ["createdAt", "DESC"],
      where: req.isAdmin ? {} : { status: "PUBLISHED" },
      // content can be very long, only the detail route returns it
      attributes: {
        exclude: ["content", ...(req.isAdmin ? [] : ["authorId", "lastEditedById"])],
      },
    });

    res.json({ status: 200, message: "success", ...result });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error: " + error });
  }
};

module.exports = getAllBlogController;
