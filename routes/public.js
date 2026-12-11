const express = require("express");
const getAllWorkController = require("../controllers/works/getAllWorkController");
const getWorkByIdController = require("../controllers/works/getWorkByIdController");
const loginUserController = require("../controllers/users/loginUserController");

const publicRouter = express.Router();

publicRouter.get("/work", getAllWorkController);
publicRouter.get("/work/:id", getWorkByIdController);
// POST so the password never ends up in a URL
publicRouter.post("/user/login", loginUserController);

module.exports = publicRouter;
