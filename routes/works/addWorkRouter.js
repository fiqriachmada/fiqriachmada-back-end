var express = require("express");

const multer = require("multer");

const authenticateTokenJWT = require("../../configs/authenticateTokenJWT");
const addWorkController = require("../../controllers/works/addWorkController");

var addWorkRouter = express.Router();

const storage = multer.memoryStorage();

const upload = multer({ storage: storage });

addWorkRouter.post("/", authenticateTokenJWT, upload.single("image"), addWorkController);

module.exports = addWorkRouter;
