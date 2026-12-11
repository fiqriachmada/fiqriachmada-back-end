const db = require("../../models");

const getWorkByIdController = async (req, res) => {
  try {
    const work = await db.works.findOne({
      where: { id: req.params.id, ...(!req.isAdmin && { isShow: true }) },
      include: [{ model: db.work_images, as: "imageData" }],
    });

    if (!work) {
      return res
        .status(404)
        .json({ status: 404, message: "Data Not Found", data: [] });
    }

    // A work can have several images, works.image_id points to the main one
    const image = work.imageData.find(({ id }) => id === work.imageId) || null;

    res.json({
      status: 200,
      message: "success",
      data: {
        ...work.dataValues,
        imageUrl: image && image.imageUrl,
        imageData: image,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error: " + error });
  }
};

module.exports = getWorkByIdController;
