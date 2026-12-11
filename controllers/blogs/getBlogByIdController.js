const db = require("../../models");

const getBlogByIdController = async (req, res) => {
  try {
    const blog = await db.blogs.findOne({
      where: { id: req.params.id, ...(!req.isAdmin && { status: "PUBLISHED" }) },
      attributes: { exclude: req.isAdmin ? [] : ["authorId", "lastEditedById"] },
      include: [{ model: db.blog_images, as: "imageData" }],
    });

    if (!blog) {
      return res
        .status(404)
        .json({ status: 404, message: "Data Not Found", data: [] });
    }

    res.json({ status: 200, message: "success", data: blog });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error: " + error });
  }
};

module.exports = getBlogByIdController;
