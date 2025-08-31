import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import nPlugin from 'eslint-plugin-n';
import securityPlugin from 'eslint-plugin-security';
import prettierConfig from 'eslint-config-prettier';

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    files: ['src/**/*.ts', 'src/**/*.js'],
    plugins: {
      n: nPlugin,
      security: securityPlugin,
    },
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        node: true,
        es2022: true,
      },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/explicit-function-return-type': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-namespace': 'warn',
      '@typescript-eslint/no-empty-object-type': 'warn',
      'n/no-unsupported-features/es-syntax': 'warn',
      'n/no-missing-import': 'warn',
      'n/no-unpublished-import': 'warn',
      'security/detect-object-injection': 'warn',
      'security/detect-non-literal-fs-filename': 'warn',
      'no-console': [
        'warn',
        {
          allow: ['error'],
        },
      ],
      'prefer-const': 'error',
      'no-var': 'error',
      complexity: ['error', 15],
      'max-depth': ['error', 4],
      'max-lines-per-function': ['warn', { max: 100, skipComments: true }],
    },
  },

  {
    files: ['**/*.test.ts', '**/*.spec.ts'],
  },

  {
    files: ['src/config/**/*.ts', 'src/container/**/*.ts', 'prisma/**/*.ts'],
    rules: {
      'no-console': 'off',
    },
  },

  {
    ignores: [
      'node_modules',
      'dist',
      'build',
      'coverage',
      'prisma/migrations',
      'generated/**/*',
      '*.js.map',
      '*.d.ts',
    ],
  },

  prettierConfig,
];
