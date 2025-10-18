// prettier.config.js (à la racine)
module.exports = {
  printWidth: 100,
  singleQuote: true,
  bracketSpacing: true,
  trailingComma: "all",
  // ⚙️ Déclaration du plugin pour organiser automatiquement les imports
  plugins: [require('prettier-plugin-organize-imports')],
};
