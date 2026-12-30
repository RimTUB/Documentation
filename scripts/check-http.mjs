import fs from 'node:fs';
const listed = JSON.parse(fs.readFileSync(new URL('./public-routes.json', import.meta.url), 'utf8')).map(page => page.route);
const routes = [...new Set(listed.flatMap(route => route.endsWith('/') ? [route] : [route,`${route}/`]))];
const failures = [];
for (let i=0;i<routes.length;i+=12) {
  await Promise.all(routes.slice(i,i+12).map(async route => {
    try {
      const response = await fetch(`http://localhost:3000${route}`);
      if (!response.ok || !(response.headers.get('content-type') || '').includes('text/html')) failures.push(`${route}: ${response.status}`);
    } catch (error) { failures.push(`${route}: ${error.message}`); }
  }));
}
console.log(`HTTP checked ${routes.length} routes; failures ${failures.length}`);
if (failures.length) console.log(failures);
process.exitCode = failures.length ? 1 : 0;
