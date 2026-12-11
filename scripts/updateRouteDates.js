// Saves when each route handler was created and last changed, taken from git.
// The result is committed because the server may not have the git history.
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
const now = new Date().toISOString();

const handlers = fs
  .readdirSync(path.join(root, "controllers"), { recursive: true })
  .filter((file) => file.endsWith("Controller.js"))
  .map((file) => [path.basename(file, ".js"), path.join("controllers", file)]);
handlers.push(["home", "routes/index.js"]);

const dates = {};
for (const [name, file] of handlers.sort()) {
  const commits = git("log", "--format=%aI", "--", file).split("\n").filter(Boolean);
  const isChanged = git("status", "--porcelain", "--", file) !== "";
  dates[name] = {
    createdAt: new Date(commits.at(-1) || now).toISOString(),
    updatedAt: isChanged ? now : new Date(commits[0]).toISOString(),
  };
}

fs.writeFileSync(path.join(root, "configs/routeDates.json"), JSON.stringify(dates, null, 2) + "\n");
