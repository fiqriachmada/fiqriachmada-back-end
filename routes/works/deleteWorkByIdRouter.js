var express = require("express");
const authenticateTokenJWT = require("../../configs/authenticateTokenJWT");
const deleteWorkByIdController = require("../../controllers/works/deleteWorkByIdController");

var deleteWorkByIdRouter = express.Router();

deleteWorkByIdRouter.delete("/:id", authenticateTokenJWT, deleteWorkByIdController);

module.exports = deleteWorkByIdRouter;
