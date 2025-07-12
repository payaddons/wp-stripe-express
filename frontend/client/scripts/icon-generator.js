const { readdirSync, writeFileSync } = require('fs');
const path = require('path');
const argv = require('./argv');
const compose = require('lodash/fp/compose');

// some helpful functions
const isSVG = (file) => /.svg$/.test(file);
const removeExtension = (file) => file.split('.')[0];
const toPascalCase = (string) =>
  string
    .match(/[a-z]+/gi)
    .map((word) => word.charAt(0).toUpperCase() + word.substr(1).toLowerCase())
    .join('');

const getIcons = (sourceFolder) => {
  return readdirSync(sourceFolder).filter(isSVG).map(removeExtension);
};

const generateContent = (icons) =>
  [
    icons
      .map((icon) => `import ${toPascalCase(icon)} from './icons/${icon}.svg';`)
      .join('\n'),
    '',
    'export default {',
    icons.map((icon) => `  ${icon}: ${toPascalCase(icon)},`).join('\n'),
    '};',
  ].join('\n');

const writeContent = (targetFile, content) => {
  writeFileSync(targetFile, content);
};

const getFullPath = (key) => {
  return path.join(process.cwd(), argv[argv.indexOf(key) + 1]);
};

(() => {
  const sourceFolder = getFullPath('--source-dir');
  const targetFile = getFullPath('--out');

  const getContent = compose([generateContent, getIcons]);

  writeContent(targetFile, getContent(sourceFolder));

  console.log('Icon component file created! ✅');
})();
