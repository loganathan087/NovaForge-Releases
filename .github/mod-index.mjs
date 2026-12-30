// Collects the releases of every listed GTA VI community mod into one small
// file, so that NovaForge asks GitHub once instead of once per mod.
//
//   GITHUB_TOKEN=… node mod-index.mjs <output-file>
//
// The mods come from PortWatch's public list. Only public release data is
// read: version, date, file names, sizes and GitHub's own SHA-256. Nothing is
// downloaded or run here, and nothing about NovaForge's users is involved.
// NovaForge still checks every download against its author's release page
// address and SHA-256, and scans it.
import { createHash } from 'node:crypto';
import { writeFile } from 'node:fs/promises';

const FEED = 'https://portwatch-vi.xyz/data/mods.json';
// Listed by NovaForge itself, or needed by other mods.
const ALSO = ['ApolloVulpez/VIronMan', 'naufalardh/tsunamihook', 'letilav0/vise'];
// Never collected: SHA-256 of `owner/repo` in small letters.
const LEFT_OUT = ['0af8b9210eabf136542f89a6c3f5f6e3c8b1f8275313590a9cbc7e8e8f64423e'];
const RELEASES = 10;
const AT_ONCE = 8;

const [out] = process.argv.slice(2);
const token = process.env.GITHUB_TOKEN;
if (!out || !token) throw new Error('Usage: GITHUB_TOKEN=… node mod-index.mjs <output-file>');

const name = /^[A-Za-z0-9_-][\w.-]{0,99}\/[A-Za-z0-9_-][\w.-]{0,99}$/;
const agent = 'NovaForge-mod-index';
const get = (url, headers = {}) => fetch(url, { headers: { 'User-Agent': agent, ...headers }, signal: AbortSignal.timeout(30_000) });

const feed = await get(FEED);
if (!feed.ok) throw new Error(`The mod list answered ${feed.status}.`);
const listed = (await feed.json()).mods;
if (!Array.isArray(listed) || listed.length < 50) throw new Error('The mod list looks wrong.');

const repos = new Map();
for (const repo of [...listed.filter((m) => m.category !== 'launchers' && !m.repoDown && (m.forge ?? 'github') === 'github').map((m) => m.repo), ...ALSO]) {
  if (typeof repo !== 'string' || !name.test(repo)) continue;
  const key = repo.toLowerCase();
  if (!LEFT_OUT.includes(createHash('sha256').update(key).digest('hex'))) repos.set(key, repo);
}

const mods = {};
const failed = [];
let gone = 0;
async function read(key, repo) {
  const answer = await get(`https://api.github.com/repos/${repo}/releases?per_page=${RELEASES}`, { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28' });
  if ([404, 451].includes(answer.status)) { gone++; return; }
  if (!answer.ok) throw new Error(`${answer.status}`);
  const from = `https://github.com/${key}/releases/download/`;
  mods[key] = (await answer.json()).filter((r) => !r.draft && !r.prerelease).map((r) => ({
    tag: r.tag_name,
    at: r.published_at,
    // Name, size, SHA-256, and the address when it isn't simply tag/name.
    files: r.assets.filter((a) => a.state === 'uploaded' && a.browser_download_url.toLowerCase().startsWith(from)).map((a) => {
      const rest = a.browser_download_url.slice(from.length);
      const file = [a.name, a.size, /^sha256:[0-9a-f]{64}$/i.test(a.digest ?? '') ? a.digest.slice(7).toLowerCase() : null];
      return rest === `${r.tag_name}/${a.name}` ? file : [...file, rest];
    }),
  }));
}
const queue = [...repos];
await Promise.all(Array.from({ length: AT_ONCE }, async () => {
  for (let next; (next = queue.shift()); ) {
    try { await read(...next); } catch {
      // A second try, then the mod is left out and NovaForge asks GitHub itself.
      await new Promise((r) => setTimeout(r, 2_000));
      try { await read(...next); } catch (e) { failed.push(`${next[1]}: ${e.message}`); }
    }
  }
}));
if (failed.length) console.warn(failed.join('\n'));
if (failed.length > repos.size / 10) throw new Error(`${failed.length} of ${repos.size} mods could not be read. The published file stays as it is.`);

const sorted = Object.fromEntries(Object.entries(mods).sort(([a], [b]) => (a < b ? -1 : 1)));
const text = JSON.stringify({ schema: 1, generated: Math.floor(Date.now() / 1000), mods: sorted });
if (text.length > 4 * 1024 * 1024) throw new Error('The file is too large.');
await writeFile(out, text);
console.log(`${Object.keys(mods).length} mods, ${gone} without a page, ${failed.length} not read, ${text.length} bytes.`);
