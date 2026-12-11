var express = require("express");

const multer = require("multer");

const authenticateTokenJWT = require("../../configs/authenticateTokenJWT");
const addUserController = require("../../controllers/users/addUserController");

var addUserRouter = express.Router();

const storage = multer.memoryStorage();

const upload = multer({ storage: storage });

addUserRouter.post("/", authenticateTokenJWT, upload.single("image"), addUserController);

module.exports = addUserRouter;
