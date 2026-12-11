const imageKitApi = require("../../configs/imageKitApi");
const db = require("../../models");

const worksModel = db.works;
const imagesModel = db.work_images;

const deleteWorkByIdController = async (req, res) => {
  const id = req.params.id;

  // Validate input
  if (!id) {
    return res.status(400).json({
      status: 400,
      message: "ID is required",
      data: [],
    });
  }

  const transaction = await db.sequelize.transaction();

  try {
    // Find the work record
    const work = await worksModel.findByPk(id, { transaction });

    if (!work) {
      await transaction.rollback();
      return res.status(404).json({
        status: 404,
        message: "Data Not Found",
        data: [],
      });
    }

    const images = await imagesModel.findAll({
      where: { workId: id },
      transaction,
    });

    // works and work_images reference each other, so unlink before deleting
    await work.update({ imageId: null }, { transaction });
    await imagesModel.destroy({ where: { workId: id }, transaction });
    // The DB runs with foreign_key_checks off, so ON DELETE CASCADE does not fire
    await db.sequelize
      .getQueryInterface()
      .bulkDelete("work_projects", { work_id: id }, { transaction });
    await work.destroy({ transaction });

    // Delete the files last, so a failed query keeps them
    for (const image of images) {
      if (image.imageId) await imageKitApi.files.delete(image.imageId);
    }

    await transaction.commit();

    res.json({
      status: 200,
      message: "Success",
      data: [],
    });
  } catch (error) {
    await transaction.rollback();
    res.status(500).json({
      status: 500,
      message: error.message || "Internal Server Error",
      data: [error.message],
    });
  }
};

module.exports = deleteWorkByIdController;
