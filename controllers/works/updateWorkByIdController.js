const imageKitApi = require("../../configs/imageKitApi");
const db = require("../../models");

const worksModel = db.works;
const imagesModel = db.work_images;

const updateWorkByIdController = async (req, res) => {
  const {
    name,
    position,
    workStatusId,
    description,
    url,
    startDate,
    endDate,
    isActive,
    sortOrder,
    isShow,
  } = req.body;
  const id = req.params.id;
  const fileData = req.file;

  // Validate input
  if (!id || !name) {
    return res.status(400).json({
      status: 400,
      message: "ID and Name are required",
      data: [],
    });
  }

  const transaction = await db.sequelize.transaction();

  try {
    // Update work entity
    const work = await worksModel.findByPk(id, { transaction });

    if (!work) {
      await transaction.rollback();
      return res.status(404).json({
        status: 404,
        message: "Data Not Found",
        data: [],
      });
    }

    let image = await imagesModel.findOne({
      where: { id: work.imageId, workId: id },
      transaction,
    });
    const previousFileId = image && image.imageId;

    await work.update(
      {
        name,
        position,
        workStatusId,
        description,
        url,
        startDate,
        endDate,
        isActive,
        sortOrder,
        isShow,
      },
      { transaction }
    );

    if (fileData) {
      const uploadResponse = await imageKitApi.files.upload({
        file: new File([fileData.buffer], fileData.originalname),
        fileName: fileData.originalname,
        folder: "personal-website",
        extensions: [
          {
            name: "google-auto-tagging",
            maxTags: 5,
            minConfidence: 95,
          },
        ],
      });
      const newImage = {
        imageUrl: uploadResponse.url,
        imageId: uploadResponse.fileId,
      };

      if (image) {
        await image.update(newImage, { transaction });
      } else {
        image = await imagesModel.create(
          { id: crypto.randomUUID(), workId: id, ...newImage },
          { transaction }
        );
        await work.update({ imageId: image.id }, { transaction });
      }

      // Delete the old file last, so a failed upload keeps it
      if (previousFileId) await imageKitApi.files.delete(previousFileId);
    }

    await transaction.commit();

    res.json({
      status: 200,
      message: "Success",
      data: {
        ...work.dataValues,
        image: image ? image.dataValues : null,
      },
    });
  } catch (error) {
    await transaction.rollback();
    res.status(500).json({
      status: 500,
      message: error.message || "Internal Server Error",
      data: [{ error: error.message }],
    });
  }
};

module.exports = updateWorkByIdController;
