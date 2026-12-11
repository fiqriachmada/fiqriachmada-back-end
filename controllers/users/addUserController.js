const imageKitApi = require("../../configs/imageKitApi");
const db = require("../../models");
const bcrypt = require("bcrypt");

const usersModel = db.users;

const addUserController = async (req, res) => {
  // const { name, description } = req.body;

  const { username, email, password } = req.body;

  const uuid = crypto.randomUUID();

  const fileData = req.file;

  const saltRounds = 10;

  const hashedPassword = await bcrypt.hash(password, saltRounds);

  const data = {
    id: uuid,
    username: username,
    email: email,
    password: hashedPassword,
    userTypeId: "usr-type-regular",
    loginTypeId: "login-type-credentials",
  };

  const usernameCount = await usersModel.count({ where: { username } });
  const emailCount = await usersModel.count({ where: { email } });

  const usernameTaken = usernameCount > 0;
  const emailTaken = emailCount > 0;

  if (usernameTaken) {
    return res.status(400).json({ message: "Username already taken" });
  } else if (emailTaken) {
    return res.status(400).json({ message: "Email already taken" });
  } else if (!username || !email || !password) {
    return res
      .status(400)
      .json({ message: "Username, email and password are required" });
  } else if (!username) {
    return res.status(400).json({ message: "Username is required" });
  } else if (username.length < 6) {
    return res
      .status(400)
      .json({ message: "Username must be at least 6 characters" });
  } else if (!email) {
    return res.status(400).json({ message: "E-mail is required" });
  } else if (!email.includes("@")) {
    return res.status(400).json({ message: "Email must contain @" });
  } else if (!password) {
    return res.status(400).json({ message: "Password is required" });
  } else if (
    !/^(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)
  ) {
    return res.status(400).json({
      message:
        "Password must be at least 8 characters and contain at least one special character",
    });
  }

  try {
    let uploadResponse = { fileId: null, url: null };

    if (fileData) {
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

    const users = await db.sequelize.transaction(async (transaction) => {
      const created = await usersModel.create(data, { transaction });
      await db.user_usernames.create(
        { id: crypto.randomUUID(), userId: uuid, username },
        { transaction }
      );
      if (fileData) {
        await db.user_images.create(
          {
            id: crypto.randomUUID(),
            userId: uuid,
            imageUrl: uploadResponse.url,
            imageId: uploadResponse.fileId,
          },
          { transaction }
        );
      }
      return created;
    });
    const { password: _hash, ...user } = users.dataValues;

    res.json({
      status: 200,
      message: "success",
      data: { ...user, imageUrl: uploadResponse.url },
    });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error: " + error });
  }
};

module.exports = addUserController;
