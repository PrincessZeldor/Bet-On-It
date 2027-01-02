/* Resolve only data before the game starts. Failure falls back to the packaged game. */
(async()=>{
 const cacheKey="betonit.studio.last.v1";
 const load=async(url,ms=3500)=>{
  const abort=new AbortController(),t=setTimeout(()=>abort.abort(),ms);
  try{const r=await fetch(url,{signal:abort.signal,cache:"no-cache",credentials:"omit"});if(!r.ok)throw Error("unavailable");return await r.json()}finally{clearTimeout(t)}
 };
 try{
  const [spec,local,link]=await Promise.all([load("studio-schema.json"),load("studio-config.json"),load("studio-link.json").catch(()=>({url:""}))]);
  const base=validateStudio(local,spec);
  let cfg=base;
  if(link.url){
   const u=new URL(link.url);
   if(u.protocol==="https:"&&u.pathname==="/studio/offline.json"&&!u.username&&!u.password&&!u.search&&!u.hash){
    let previous=null;
    try{const saved=JSON.parse(localStorage.getItem("preview9:"+cacheKey));if(saved?.url===u.href)previous=validateStudio(saved.config,spec,base)}catch{}
    try{
     const response=await load(u.href);
     if(response.revision>0){cfg=validateStudio(response.config,spec,base);try{localStorage.setItem("preview9:"+cacheKey,JSON.stringify({url:u.href,config:cfg}))}catch{}}
     else cfg=previous||base;
    }catch{cfg=previous||base}
   }
  }
  globalThis.BOI_CONFIG=cfg;
 }catch(e){console.warn("Bet On It: using safe built-in settings.",e.message)}
 try{globalThis.BOI_DECK8=await load("deck8.json")}catch{}
 const app=document.createElement("script");app.src="app.js?v=9.0.0-preview";document.body.appendChild(app);
})();
