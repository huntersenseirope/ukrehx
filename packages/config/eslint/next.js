// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import nextPlugin from '@next/eslint-plugin-next';
import { defineConfig } from 'eslint/config';
import reactHooks from 'eslint-plugin-react-hooks';
import base from './base.js';

export default defineConfig(
  base,
  nextPlugin.configs['core-web-vitals'],
  reactHooks.configs.flat.recommended,
);
