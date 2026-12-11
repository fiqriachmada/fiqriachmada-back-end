const db = require("../../models");
const paginate = require("../../configs/paginate");

const getAllWorkController = async (req, res) => {
  try {
    const result = await paginate(db.works, { ...req.query, ...req.body }, {
      searchable: ["name", "position", "description"],
      sortable: ["name", "position", "startDate", "endDate", "sortOrder", "createdAt", "updatedAt"],
      defaultSort: ["sortOrder", "ASC"],
      where: req.isAdmin ? {} : { isShow: true },
      include: [{ model: db.work_images, as: "imageData", separate: true }],
    });

    res.json({ status: 200, message: "success", ...result });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error: " + error });
  }
};

module.exports = getAllWorkController;
