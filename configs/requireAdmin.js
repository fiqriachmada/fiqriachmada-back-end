const db = require("../models");

// Reads the DB on every request, so a demoted or deactivated admin loses access at once
async function requireAdmin(req, res, next) {
  const user = await db.users.findByPk(req.userId);

  if (!user || !user.isActive || user.userTypeId !== "usr-type-super-admin") {
    return res.status(403).json({ message: "Admin only" });
  }

  req.isAdmin = true;
  next();
}

module.exports = requireAdmin;
