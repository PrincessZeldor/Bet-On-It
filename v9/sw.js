"use strict";
const root=self.registration.scope;
const prefix="bet-on-it-"+new URL(root).pathname+"-";
const version=prefix+"9.0.0-preview-unified";
const url=path=>new URL(path,root).href;
const assets=["./","deck8.json","lab.html","organiser.html","app.js","fit.js","sound.js","play-chooser.js","studio-loader.js","studio-schema.js","studio-schema.json","studio-config.json","studio-link.json","manifest.webmanifest","bet-180.png","bet-192.png","bet-512.png"];
const media=["assets/main-theme.mp3","assets/box.png","assets/moon.png","assets/farm.png","assets/toys.mp3","assets/original-audio.js","assets/pixel-audio.js","assets/menu.webp","assets/choose.webp","assets/winners.webp"];
const avatars=[1798242549536,1798242554060,1798242595102,1798242603893,1798242610268,1798242616107];
self.addEventListener("install",event=>event.waitUntil((async()=>{
  const cache=await caches.open(version);
  await cache.addAll(assets.concat(media).map(path=>new Request(url(path),{cache:"reload"})));
  const html=await (await cache.match(root)).text();
  const styles=new Set();
  for(const [,href] of html.matchAll(/<link\b[^>]*\bhref\s*=\s*["']([^"']+\.css(?:\?[^"']*)?)["']/gi)){
    const path=url(href);
    if(path.startsWith(root))styles.add(path);
  }
  await cache.addAll([...styles].map(path=>new Request(path,{cache:"reload"})));
  await cache.addAll(avatars.map(id=>url("assets/"+id+".png")));
  await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET"||!request.url.startsWith(root))return;
  const path=request.url.slice(root.length).split("?")[0];
  if(!media.includes(path)&&!/^(?:index\.html|deck8\.json|lab\.html|organiser\.html|app\.js|fit\.js|sound\.js|play-chooser\.js|studio-(?:loader|schema)\.js|studio-(?:schema|config|link)\.json|manifest\.webmanifest|bet-\d+\.png|[^/]+\.css|assets\/[\w.-]+\.png)?$/.test(path))return;
  const key=path==="index.html"?root:request.url;
  event.respondWith((async()=>{
    const cache=await caches.open(version);
    if(media.includes(path)){
      const saved=await cache.match(key,{ignoreSearch:true});
      if(saved){
        const range=request.headers.get?.("range");
        if(range&&path.endsWith(".mp3")){
          const m=/^bytes=(\d+)-(\d*)$/.exec(range);
          if(m){
            const bytes=await saved.arrayBuffer(),start=Number(m[1]),end=m[2]?Math.min(Number(m[2]),bytes.byteLength-1):bytes.byteLength-1;
            if(start>end)return new Response(null,{status:416});
            return new Response(bytes.slice(start,end+1),{status:206,headers:{"Content-Type":"audio/mpeg","Accept-Ranges":"bytes","Content-Range":"bytes "+start+"-"+end+"/"+bytes.byteLength,"Content-Length":String(end-start+1)}});
          }
        }
        return saved;
      }
    }
    try{
      const result=await fetch(request);
      if(result.ok&&result.type!=="opaque"){
        try{await cache.put(key,result.clone());}catch{}
        return result;
      }
      return await cache.match(key,{ignoreSearch:true})||result;
    }catch(error){
      const saved=await cache.match(key,{ignoreSearch:true});
      if(saved)return saved;
      throw error;
    }
  })());
});
