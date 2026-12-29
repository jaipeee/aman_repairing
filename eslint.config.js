const nextVitals = require('eslint-config-next/core-web-vitals');

module.exports = [
  { ignores: ['**/.next/**', '**/node_modules/**'] },
  ...nextVitals,
  { settings: { next: { rootDir: 'client/' } } },
  { files: ['client/**'], rules: { '@next/next/no-html-link-for-pages': ['error', 'client/src/app'] } },
];
