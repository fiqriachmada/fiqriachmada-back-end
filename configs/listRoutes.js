// Required inside the function because routes/index.js uses this file too
function listRoutes() {
  const routers = {
    "": require("../routes/index"),
    "/api/public": require("../routes/public"),
    "/api/protected": require("../routes/protected"),
  };

  return Object.entries(routers).flatMap(([prefix, router]) =>
    router.stack
      .filter((layer) => layer.route)
      .map(({ route }) => ({
        method: Object.keys(route.methods)[0].toUpperCase(),
        path: prefix + route.path,
        isProtected: prefix === "/api/protected",
      }))
  );
}

module.exports = listRoutes;
