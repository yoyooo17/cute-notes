/* 全部檔案先存進裝置，之後離線也能開；有新版時在背景下載，下次打開就換新 */
const V='cute-27e050a01676',FILES=["./","app.bin","huninn.woff2","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","wenkai.woff2"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cute-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 if(/\/course(\/|$)/.test(new URL(e.request.url).pathname))return; /* course 資料夾是另一份筆記，不要攔 */
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
