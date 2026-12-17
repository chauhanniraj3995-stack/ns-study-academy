const CACHE='ns-study-academy-v9';
const FILES=['./','./index.html','./manifest.json','./logo.jpg','./logo.jpg?v=7','./icon.svg','./notes.html','./model-papers.html','./repeated-questions.html','./subjective.html','./wallet.html','./repeated-questions.html','./model-papers.html'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('ns-study-academy-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const request=event.request;
 event.respondWith(caches.match(request).then(cached=>{
  if(cached)return cached;
  return fetch(request).then(response=>{
   if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy));}
   return response;
  }).catch(()=>{
   if(request.mode==='navigate')return caches.match('./index.html');
   return new Response('ऑफलाइन हैं। इंटरनेट चालू करके दोबारा कोशिश करें।',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
  });
 }));
});
