import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const publicFolder = 'app/public/';
const read = file => readFileSync(file, 'utf8');
const styles = readdirSync('app/assets/styles/modules').map(file => read(`app/assets/styles/modules/${file}`)).join('\n');
const used = new Set((read('app/index.html') + styles).match(/assets\/images\/[\w/-]+\.(?:jpg|png|svg)/g));
const stored = readdirSync(`${publicFolder}assets/images`, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => `${entry.parentPath}/${entry.name}`.replace(publicFolder, ''));

test('each picture the page asks for is there, and no other', () => {
  expect(stored.sort()).toEqual([...used].sort());
});
