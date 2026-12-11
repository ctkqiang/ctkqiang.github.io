import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const repoRoot = path.resolve(projectRoot, '..');

if (!fs.existsSync(distDir)) {
  console.error('dist directory not found. Run npm run build first.');
  process.exit(1);
}

const managedDirs = ['assets', 'images', 'projects', 'resume'];
for (const dir of managedDirs) {
  const target = path.join(repoRoot, dir);
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
  }
}

const copyRecursive = (src, dest) => {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
};

for (const entry of fs.readdirSync(distDir)) {
  copyRecursive(path.join(distDir, entry), path.join(repoRoot, entry));
}

console.log('Synced dist/ to GitHub Pages repository root cleanly.');
