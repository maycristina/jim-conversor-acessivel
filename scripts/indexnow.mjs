// Avisa Bing, Yandex e outros buscadores (IndexNow) de todas as URLs do sitemap do site.
// Rode DEPOIS de publicar. Uso: node scripts/indexnow.mjs https://mabo.cc
const KEY = 'ba5fe6acdd8efe893deead80ac434706';
const site = (process.argv[2] || '').replace(/\/$/, '');
if (!site.startsWith('https://')) { console.error('Informe o site, ex.: https://mabo.cc'); process.exit(1); }
const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) { console.error('Nenhuma URL no sitemap.'); process.exit(1); }
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key: KEY, keyLocation: `${site}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow ${site}: HTTP ${r.status} (${urls.length} URLs)`);
