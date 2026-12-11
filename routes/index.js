var express = require('express');
const listRoutes = require("../configs/listRoutes");
var router = express.Router();

/* GET home page. */
router.get('/', function home(req, res, next) {
  res.render('index', {
    title: 'Fiqriachmada API',
    routes: listRoutes(),
    baseUrl: `${req.protocol}://${req.get('host')}`,
  });
});

module.exports = router;
