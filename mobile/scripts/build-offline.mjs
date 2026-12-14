import { readdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
async function list(dir) {
  const results = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = `${dir}/${entry.name}`;
    if (entry.isDirectory()) results.push(...(await list(p)));
    else if (!["sw.js", ".DS_Store"].includes(entry.name)) results.push(p);
  }
  return results;
}
const files = await list("dist");
const digest = createHash("sha256");
for (const f of files) digest.update(await readFile(f));
const name = `teranga-mobile-${digest.digest("hex").slice(0, 12)}`;
const urls = files.map((p) => "./" + p.slice(5));
const sw = `const CACHE=${JSON.stringify(name)};const FILES=${JSON.stringify(urls)};
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('teranga-mobile-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin)return;const entry=FILES.some(p=>new URL(p,self.location).href===url.href);if(!entry&&event.request.mode!=='navigate')return;event.respondWith(caches.open(CACHE).then(async c=>{if(event.request.mode==='navigate'){try{return await fetch(event.request)}catch{return (await c.match('./index.html'))||Response.error()}}return (await c.match(event.request))||fetch(event.request)}))});`;
await writeFile("dist/sw.js", sw);
console.log(
  `Aperçu installable prêt : ${files.length} fichiers locaux, ${name}.`,
);
