import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import http from 'node:http';
const root = fileURLToPath(new URL('../', import.meta.url));
const expo = fileURLToPath(new URL('../expo-go/', import.meta.url));
const children = [];
const stop = () => { for (const child of children) child.kill(); };
process.on('SIGINT', () => { stop(); process.exit(); });
process.on('SIGTERM', () => { stop(); process.exit(); });
const existing = await new Promise(resolve => {
  const req = http.get('http://127.0.0.1:5175', res => { res.resume(); resolve(res.statusCode === 200); });
  req.on('error', () => resolve(false)); req.setTimeout(1500, () => { req.destroy(); resolve(false); });
});
if (!existing) children.push(spawn(process.execPath, [root + 'node_modules/vite/bin/vite.js', '--host', '0.0.0.0', '--port', '5175', '--strictPort'], { cwd: root, stdio: 'inherit' }));
const child = spawn(process.execPath, [expo + 'node_modules/expo/bin/cli', 'start', '--go', '--lan', '--port', '8082'], { cwd: expo, stdio: 'inherit' });
children.push(child);
child.on('exit', code => { stop(); process.exit(code || 0); });
