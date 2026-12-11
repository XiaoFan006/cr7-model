// Reassemble cr7.glb from GitHub parts.  Usage: node merge-glb.mjs
// Fetches parts/cr7.glb.part1..4 (override via manifest), concatenates, verifies sha256.
import fs from 'node:fs';
import crypto from 'node:crypto';

const REPO = 'XiaoFan006/cr7-model';
const BRANCH = 'main';
const BASE = process.env.GH_BASE || `https://raw.githubusercontent.com/${REPO}/${BRANCH}`;
const manifest = JSON.parse(process.env.MANIFEST || fs.readFileSync('manifest.json', 'utf8'));

const bufs = [];
for (const c of manifest.chunks) {
  const url = `${BASE}/parts/${c.name}`;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  const buf = Buffer.from(await r.arrayBuffer());
  const sha = crypto.createHash('sha256').update(buf).digest('hex');
  if (buf.length !== c.size || sha !== c.sha256) {
    throw new Error(`chunk ${c.name} mismatch: got ${buf.length}/${sha}, want ${c.size}/${c.sha256}`);
  }
  console.log(`${c.name} ok (${buf.length} bytes)`);
  bufs.push(buf);
}
const whole = Buffer.concat(bufs);
const wholeSha = crypto.createHash('sha256').update(whole).digest('hex');
if (whole.length !== manifest.bytes || wholeSha !== manifest.sha256) {
  throw new Error(`joined file mismatch: ${whole.length}/${wholeSha}`);
}
fs.writeFileSync('cr7.glb', whole);
console.log(`wrote cr7.glb  ${whole.length} bytes  sha256=${wholeSha}`);
