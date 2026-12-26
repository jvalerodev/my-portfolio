module.exports = {
  // Type check TypeScript files
  '**/*.(ts|tsx)': () => 'bunx tsc --noEmit',

  // Lint then format TypeScript and JavaScript files
  '**/*.(ts|tsx|js|mjs)': (filenames) => [
    `bunx oxlint --fix --no-error-on-unmatched-pattern ${filenames.map((filename) => `"${filename}"`).join(' ')}`,
    `bunx oxfmt --write --no-error-on-unmatched-pattern ${filenames.map((filename) => `"${filename}"`).join(' ')}`
  ],

  // Format Markdown, JSON, and CSS
  '**/*.(md|json|css)': (filenames) =>
    `bunx oxfmt --write --no-error-on-unmatched-pattern ${filenames.map((filename) => `"${filename}"`).join(' ')}`
};
