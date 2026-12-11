const db = require("../../models");

const getAllWorkController = async (req, res) => {
  try {
    const works = await db.works.findAll({
      where: req.isAdmin ? {} : { isShow: true },
      include: [{ model: db.work_images, as: "imageData" }],
      order: [["sortOrder", "ASC"]],
    });

    res.json({ status: 200, message: "success", data: works });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error: " + error });
  }
};

module.exports = getAllWorkController;
