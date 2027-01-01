import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // The site is static files, so there is no server for next/image to resize pictures on.
  { rules: { '@next/next/no-img-element': 'off' } },
  { rules: { '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }] } },
  // Rules of a game stay free of React, so that they can be tested without a screen.
  {
    files: ['src/games/**/logic/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['react', 'react-dom', 'lucide-react', '**/components/**'],
              message: 'Keep logic/ free of React.',
            },
          ],
        },
      ],
    },
  },
  // Games may use the shared parts, but not each other.
  {
    files: ['src/games/*/**'],
    ignores: ['src/games/shared/**'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ImportDeclaration[source.value=/^@\\u002Fgames\\u002F(?!shared\\u002F|types$|catalogue$)/]',
          message: 'A game may not import from another game. Move the part to src/games/shared/.',
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
]);

export default eslintConfig;
