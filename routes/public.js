const express = require("express");
const getAllWorkController = require("../controllers/works/getAllWorkController");
const getWorkByIdController = require("../controllers/works/getWorkByIdController");
const getAllProjectController = require("../controllers/projects/getAllProjectController");
const getProjectByIdController = require("../controllers/projects/getProjectByIdController");
const getAllBlogController = require("../controllers/blogs/getAllBlogController");
const getBlogByIdController = require("../controllers/blogs/getBlogByIdController");
const loginUserController = require("../controllers/users/loginUserController");

const publicRouter = express.Router();

publicRouter.get("/work", getAllWorkController);
publicRouter.get("/work/:id", getWorkByIdController);
publicRouter.get("/project", getAllProjectController);
publicRouter.get("/project/:id", getProjectByIdController);
publicRouter.get("/blog", getAllBlogController);
publicRouter.get("/blog/:id", getBlogByIdController);
// POST so the password never ends up in a URL
publicRouter.post("/user/login", loginUserController);

module.exports = publicRouter;
