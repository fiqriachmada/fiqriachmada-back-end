const ImageKit = require("@imagekit/nodejs");
const config = require("./config");

const env = process.env.NODE_ENV || "development";
const imageKitConfig = config[env];

var imageKitApi = new ImageKit({
  privateKey: imageKitConfig.imageKitPrivateKey,
});

module.exports = imageKitApi;
