// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['**/dist/**', '**/.next/**', '**/.turbo/**', '**/next-env.d.ts']),
  js.configs.recommended,
  tseslint.configs.recommended,
);
