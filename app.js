var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

var indexRouter = require("./routes/index");

var apiRouter = require("./routes/api");

var app = express();

// The host ends HTTPS at its proxy, this keeps the URLs on the pages as https
app.set("trust proxy", 1);

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
// Express 5 leaves req.body undefined when the request has no body
app.use((req, res, next) => {
  req.body ??= {};
  next();
});
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use(
  "/vendor/basecoat",
  express.static(path.join(__dirname, "node_modules/basecoat-css/dist"))
);
app.use(
  "/vendor/font",
  express.static(
    path.join(__dirname, "node_modules/@fontsource-variable/plus-jakarta-sans")
  )
);
app.use(
  "/vendor/monaco",
  express.static(path.join(__dirname, "node_modules/monaco-editor/min"))
);

app.use("/", indexRouter);
app.use("/api", apiRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  res.locals.homeUrl = `${req.protocol}://${req.get("host")}/`;

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
