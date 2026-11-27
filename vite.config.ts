import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function promptOrderPlugin(): Plugin {
  const virtualId = 'virtual:prompt-order';
  const resolvedId = '\0' + virtualId;

  const getCreatedTimestamp = (filePath: string): number => {
    try {
      const out = execFileSync(
        'git',
        ['log', '--diff-filter=A', '--follow', '--format=%ct', '-1', '--', filePath],
        { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
      ).trim();
      const parsed = Number.parseInt(out.split(/\r?\n/)[0] ?? '', 10);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    } catch {
      // Fallback to filesystem mtime when git history is unavailable
    }
    try {
      return Math.floor(fs.statSync(filePath).mtimeMs / 1000);
    } catch {
      return 0;
    }
  };

  return {
    name: 'prompt-order-plugin',
    resolveId(id) {
      if (id === virtualId) return resolvedId;
      return null;
    },
    load(id) {
      if (id !== resolvedId) return null;
      const promptsDir = path.resolve(__dirname, 'src/content/prompts');
      const timestamps: Record<string, number> = {};
      if (fs.existsSync(promptsDir)) {
        for (const file of fs.readdirSync(promptsDir)) {
          if (file.endsWith('.json')) {
            timestamps[file] = getCreatedTimestamp(path.join(promptsDir, file));
          }
        }
      }
      return `const promptTimestamps = ${JSON.stringify(timestamps)};\nexport default promptTimestamps;\n`;
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), promptOrderPlugin()],
});
