import markedEslintConfig from '@markedjs/eslint-config';

export default [
  {
    ignores: ['**/lib'],
  },
  {
    rules: {
      "eqeqeq": 'smart',
    }
  },
  ...markedEslintConfig,
];
