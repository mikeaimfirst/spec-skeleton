// hash-manifest.mjs  -  SHA-256 manifest for deliverables. Node, zero dependencies.
// Usage: node template/hash-manifest.mjs > MANIFEST.sha256
//        node template/hash-manifest.mjs --verify
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const SKIP = new Set(['node_modules', '.next', '.git', 'out', 'dist', 'build']);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP.has(entry.name)) yield* walk(p);
    } else if (entry.isFile()) {
      yield p;
    }
  }
}

function sha256(buf) { return createHash('sha256').update(buf).digest('hex'); }

const mode = process.argv[2] === '--verify' ? 'verify' : 'write';
if (mode === 'write') {
  for await (const p of walk(ROOT)) {
    const buf = await readFile(p);
    console.log(sha256(buf) + '  ' + relative(ROOT, p).split('\\').join('/'));
  }
} else {
  const manifest = await readFile(join(ROOT, 'MANIFEST.sha256'), 'utf8');
  let bad = 0;
  for (const line of manifest.split('\n')) {
    const m = line.match(/^([0-9a-f]{64})  (.+)$/);
    if (!m) continue;
    const buf = await readFile(join(ROOT, m[2]));
    if (sha256(buf) !== m[1]) { console.log('MISMATCH ' + m[2]); bad++; }
  }
  console.log(bad === 0 ? 'OK: all files match' : 'FAIL: ' + bad + ' mismatched');
  process.exit(bad === 0 ? 0 : 1);
}