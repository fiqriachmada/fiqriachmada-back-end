const express = require("express");
const multer = require("multer");
const authenticateTokenJWT = require("../configs/authenticateTokenJWT");
const requireAdmin = require("../configs/requireAdmin");
const getAllWorkController = require("../controllers/works/getAllWorkController");
const getWorkByIdController = require("../controllers/works/getWorkByIdController");
const addWorkController = require("../controllers/works/addWorkController");
const updateWorkByIdController = require("../controllers/works/updateWorkByIdController");
const deleteWorkByIdController = require("../controllers/works/deleteWorkByIdController");
const getAllProjectController = require("../controllers/projects/getAllProjectController");
const getProjectByIdController = require("../controllers/projects/getProjectByIdController");
const getAllBlogController = require("../controllers/blogs/getAllBlogController");
const getBlogByIdController = require("../controllers/blogs/getBlogByIdController");
const addUserController = require("../controllers/users/addUserController");

const protectedRouter = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

protectedRouter.use(authenticateTokenJWT, requireAdmin);

protectedRouter.post("/work/list", getAllWorkController);
protectedRouter.post("/work/detail/:id", getWorkByIdController);
protectedRouter.post("/work/add", upload.single("image"), addWorkController);
protectedRouter.post("/work/update/:id", upload.single("image"), updateWorkByIdController);
protectedRouter.post("/work/delete/:id", deleteWorkByIdController);
protectedRouter.post("/project/list", getAllProjectController);
protectedRouter.post("/project/detail/:id", getProjectByIdController);
protectedRouter.post("/blog/list", getAllBlogController);
protectedRouter.post("/blog/detail/:id", getBlogByIdController);
protectedRouter.post("/user/add", upload.single("image"), addUserController);

module.exports = protectedRouter;
