const fs = require("fs");
const path = require("path");

class PluginLoader {

  static load(roleName) {

    const fileName = roleName
      .toLowerCase()
      .replace(/\s+/g, "-");

    const pluginPath = path.join(
      __dirname,
      "../../plugins",
      `${fileName}.json`
    );

    if (!fs.existsSync(pluginPath)) {
      throw new Error(
        `Role configuration not found for ${roleName}`
      );
    }

    return JSON.parse(
      fs.readFileSync(pluginPath, "utf-8")
    );
  }
}

module.exports = PluginLoader;