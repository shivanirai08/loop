const fs = require('node:fs');
const path = require('node:path');

const settingsPath = path.join(
  __dirname,
  '..',
  'node_modules',
  '@react-native',
  'gradle-plugin',
  'settings.gradle.kts',
);

if (!fs.existsSync(settingsPath)) {
  throw new Error(`React Native Gradle settings file not found: ${settingsPath}`);
}

const settings = fs.readFileSync(settingsPath, 'utf8');
const outdatedVersion = '.version("0.5.0")';
const compatibleVersion = '.version("1.0.0")';

if (settings.includes(outdatedVersion)) {
  fs.writeFileSync(settingsPath, settings.replace(outdatedVersion, compatibleVersion));
} else if (!settings.includes(compatibleVersion)) {
  throw new Error(`Unexpected Foojay resolver version in ${settingsPath}`);
}
