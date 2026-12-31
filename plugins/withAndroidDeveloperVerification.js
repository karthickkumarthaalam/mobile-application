const { withDangerousMod } = require("expo/config-plugins");

const fs = require("fs");
const path = require("path");

const withAndroidDeveloperVerification = (config) => {
  return withDangerousMod(config, [
    "android",
    async (config) => {
      const projectRoot = config.modRequest.projectRoot;
      const androidRoot = config.modRequest.platformProjectRoot;

      const sourceFile = path.join(
        projectRoot,
        "verification",
        "adi-registration.properties",
      );

      const targetDirectory = path.join(
        androidRoot,
        "app",
        "src",
        "main",
        "assets",
      );

      const targetFile = path.join(
        targetDirectory,
        "adi-registration.properties",
      );

      if (!fs.existsSync(sourceFile)) {
        throw new Error(
          "Android verification token file not found: " + sourceFile,
        );
      }

      fs.mkdirSync(targetDirectory, { recursive: true });
      fs.copyFileSync(sourceFile, targetFile);

      console.log("Android developer verification token copied successfully.");

      return config;
    },
  ]);
};

module.exports = withAndroidDeveloperVerification;
