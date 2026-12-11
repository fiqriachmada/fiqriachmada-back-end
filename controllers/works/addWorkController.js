const imageKitApi = require("../../configs/imageKitApi");
const db = require("../../models");
const crypto = require("crypto");

const worksModel = db.works;
const imagesModel = db.work_images;

const addWorkController = async (req, res) => {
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
  const uuid = crypto.randomUUID();
  const fileData = req.file;

  // Validasi input
  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }

  try {
    let uploadResponse = { fileId: null, url: null };

    if (fileData) {
      // Upload the file if it exists
      uploadResponse = await imageKitApi.files.upload({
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
    }

    const works = await db.sequelize.transaction(async (transaction) => {
      const work = await worksModel.create(
        {
          id: uuid,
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
        // works and work_images reference each other, so link the image last
        const image = await imagesModel.create(
          {
            id: crypto.randomUUID(),
            workId: uuid,
            imageUrl: uploadResponse.url,
            imageId: uploadResponse.fileId,
          },
          { transaction }
        );
        await work.update({ imageId: image.id }, { transaction });
      }
      return work;
    });

    res.json({
      status: 200,
      message: "success",
      data: { ...works.dataValues },
    });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error: " + error.message });
  }
};

module.exports = addWorkController;
