// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import base from '@stakeflow/config/eslint/base';
import { defineConfig, globalIgnores } from 'eslint/config';

// The Prisma client is generated code.
export default defineConfig(globalIgnores(['src/generated/**']), base);
