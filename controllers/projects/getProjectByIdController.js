const db = require("../../models");

const getProjectByIdController = async (req, res) => {
  try {
    const project = await db.projects.findOne({
      where: { id: req.params.id, ...(!req.isAdmin && { isActive: true }) },
      include: [{ model: db.project_images, as: "imageData" }],
    });

    if (!project) {
      return res
        .status(404)
        .json({ status: 404, message: "Data Not Found", data: [] });
    }

    res.json({ status: 200, message: "success", data: project });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error: " + error });
  }
};

module.exports = getProjectByIdController;
