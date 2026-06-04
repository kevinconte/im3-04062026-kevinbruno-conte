import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

function loadEnvFile(filePath) {
  if (!existsSync(filePath)) {
    return;
  }

  const content = readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const idx = line.indexOf('=');
    if (idx <= 0) continue;

    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();

    // Support single or double quoted values in .env
    if ((value.startsWith("'") && value.endsWith("'")) || (value.startsWith('"') && value.endsWith('"'))) {
      value = value.slice(1, -1);
    }

    process.env[key] = value;
  }
}

import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const backendDir = resolve(__dirname, '..');
const rootEnv = resolve(backendDir, '../../.env');

loadEnvFile(rootEnv);

// On WSL, resolve the Windows host IP dynamically so the DB_URL
// keeps working even when the gateway address changes after a reboot.
if (process.platform === 'linux' && existsSync('/proc/sys/fs/binfmt_misc/WSLInterop')) {
  try {
    const gatewayIp = execSync("ip route show default | awk '{print $3}'", { encoding: 'utf8' }).trim();
    if (gatewayIp && process.env.DB_URL) {
      process.env.DB_URL = process.env.DB_URL.replace(
        /\/\/[^:/]+:(\d+)/,
        `//${gatewayIp}:$1`,
      );
    }
  } catch { /* not on WSL or ip command unavailable */ }
}

const isWindows = process.platform === 'win32';
const command = isWindows ? 'mvnw.cmd' : './mvnw';
const args = ['spring-boot:run'];

const child = spawn(command, args, {
  cwd: backendDir,
  stdio: 'inherit',
  shell: isWindows,
  env: process.env,
});

child.on('exit', (code) => {
  process.exit(code ?? 1);
});

child.on('error', (err) => {
  console.error('[pawperfect-backend] Failed to start backend:', err.message);
  process.exit(1);
});
