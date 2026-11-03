const fs = require("node:fs");
const path = require("node:path");
const babel = require("@babel/core");
const source = path.resolve(__dirname, "../src") + path.sep;
const original = require.extensions[".js"];
require.extensions[".css"] = () => {};
require.extensions[".js"] = (module, filename) => {
  if (!filename.startsWith(source)) return original(module, filename);
  const result = babel.transformSync(fs.readFileSync(filename, "utf8"), {
    filename,
    babelrc: false,
    configFile: false,
    presets: [
      [require.resolve("@babel/preset-env"), { targets: { node: "current" } }],
      [require.resolve("@babel/preset-react"), { runtime: "automatic" }],
    ],
  });
  module._compile(result.code, filename);
};
