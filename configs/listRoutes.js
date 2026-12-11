const routeDates = require("./routeDates.json");

// Protected routes are closed for testing on the home page unless listed here
const testableProtected = [
  "/api/protected/work/list",
  "/api/protected/work/detail/:id",
];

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
      .map(({ route }) => {
        const path = prefix + route.path;
        const isProtected = prefix === "/api/protected";

        return {
          method: Object.keys(route.methods)[0].toUpperCase(),
          path,
          isProtected,
          // The last handler is the controller, its name is the key in routeDates.json
          ...routeDates[route.stack.at(-1).name],
          canTest: !isProtected || testableProtected.includes(path),
        };
      })
  );
}

module.exports = listRoutes;
