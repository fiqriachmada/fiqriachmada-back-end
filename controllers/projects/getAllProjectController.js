const db = require("../../models");
const paginate = require("../../configs/paginate");

const getAllProjectController = async (req, res) => {
  try {
    const result = await paginate(db.projects, { ...req.query, ...req.body }, {
      searchable: ["title", "description"],
      sortable: ["title", "description", "createdAt", "updatedAt"],
      defaultSort: ["createdAt", "DESC"],
      where: req.isAdmin ? {} : { isActive: true },
      include: [{ model: db.project_images, as: "imageData", separate: true }],
    });

    res.json({ status: 200, message: "success", ...result });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error: " + error });
  }
};

module.exports = getAllProjectController;
