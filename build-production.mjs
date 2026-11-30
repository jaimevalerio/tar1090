// Package static assets only. Preserve the Pi's config, database, history and services.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const database = process.argv[2];
if (!/^db-[a-z0-9]+$/.test(database || '')) throw new Error('Pass the installed database directory');
const out = '.production-release';
if (fs.existsSync(out) && fs.readdirSync(out).length) throw new Error('Release directory must be empty; archive or remove the generated directory first');
fs.mkdirSync(out, {recursive:true});
fs.cpSync('html', out, {recursive:true, filter: source => !['config.js','aircraft-icons-preview.html'].includes(path.basename(source))});
const hash = body => crypto.createHash('md5').update(body).digest('hex');
const atlas = fs.readFileSync(`${out}/images/modern-aircraft.svg`);
const atlasName = `modern-aircraft_${hash(atlas)}.svg`;
fs.renameSync(`${out}/images/modern-aircraft.svg`, `${out}/images/${atlasName}`);
const script = fs.readFileSync(`${out}/script.js`, 'utf8').replaceAll('images/modern-aircraft.svg', `images/${atlasName}`);
fs.writeFileSync(`${out}/script.js`, script);
let index = fs.readFileSync(`${out}/index.html`, 'utf8').replace('let databaseFolder = "db2";', `let databaseFolder = "${database}";`);
for (const name of fs.readdirSync(out).filter(name => /\.(js|css)$/.test(name))) {
    const body = fs.readFileSync(`${out}/${name}`);
    const hashed = name.replace(/(\.[^.]+)$/, `_${hash(body)}$1`);
    fs.renameSync(`${out}/${name}`, `${out}/${hashed}`);
    index = index.replaceAll(`"${name}"`, `"${hashed}"`).replaceAll(`'${name}'`, `'${hashed}'`);
}
fs.writeFileSync(`${out}/index.html`, index);
console.log(`Static release built in ${out}; installed config.js and ${database} must be retained.`);
