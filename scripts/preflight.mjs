// Stops a release while any placeholder is left.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
const read = (f) => readFileSync(f, 'utf8'), todo = [];
const cfg = read('src/lib/config.ts'), app = JSON.parse(read('app.json')).expo;
if (/YOUR NAME/.test(cfg)) todo.push('src/lib/config.ts: set company');
if (/@example\.com/.test(cfg)) todo.push('src/lib/config.ts: set supportEmail');
if (/https:\/\/example\.com/.test(cfg)) todo.push('src/lib/config.ts: set privacyUrl and the Android terms link to your hosted pages');
if (/yourcompany/.test(app.ios.bundleIdentifier + app.android.package)) todo.push('app.json: set ios.bundleIdentifier and android.package');
for (const f of readdirSync('site')) if (/YOUR NAME|EFFECTIVE DATE|example\.com/.test(read(`site/${f}`))) todo.push(`site/${f}: fill in name, email or date`);
const png = readFileSync('assets/icon.png'); if (png.readUInt32BE(16) !== 1024 || [4, 6].includes(png[25])) todo.push('assets/icon.png must be 1024 x 1024 with no transparency');
if (!existsSync('store/screenshots/1.png')) todo.push('store/screenshots is empty');
console.log(todo.length ? `Not ready yet:\n- ${todo.join('\n- ')}` : 'Ready to build.'); process.exit(todo.length ? 1 : 0);
