import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// the same "@/" shortcut as in tsconfig.json
export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});
