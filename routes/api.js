var express = require("express");
var cors = require("cors");

const publicRouter = require("./public");
const protectedRouter = require("./protected");

var api = express();

api.use(cors());

api.use("/public", publicRouter);
api.use("/protected", protectedRouter);

module.exports = api;
