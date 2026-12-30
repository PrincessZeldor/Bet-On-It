/* Shared browser data validation. No executable settings or arbitrary HTML. */
globalThis.validateStudio=function(data,spec,baseline){
 const fail=(ok,msg)=>{if(!ok)throw Error(msg)};
 const obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
 const same=(a,b)=>obj(a)&&Object.keys(a).length===Object.keys(b).length&&Object.keys(b).every(k=>Object.hasOwn(a,k));
 const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
 const safe=(v,max)=>typeof v==="string"&&v.length<=max&&!/[<>"\x00-\x08\x0b-\x1f\x7f]/.test(v);
 const levels=["Easy","Medium","Hard","Extreme"];
 fail(obj(data)&&data.schema===1&&["offline","multiplayer"].includes(data.edition),"Wrong configuration format");
 if(baseline)fail(data.edition===baseline.edition&&same(data,baseline),"Wrong edition or missing data");
 fail(same(data.settings,spec.settings)&&same(data.cards,spec.cards),"Wrong configuration sections");
 const packs=data.cards.packs;fail(Array.isArray(packs)&&int(packs.length,1,60),"Use 1–60 categories");
 function value(v,f,path){
  let ok=false;
  switch(f.type){
   case "int":ok=int(v,f.min,f.max);break;
   case "pack":ok=int(v,0,packs.length-1);break;
   case "bool":ok=typeof v==="boolean";break;
   case "text":ok=safe(v,f.max);break;
   case "select":ok=f.choices.includes(v);break;
   case "color":ok=typeof v==="string"&&/^#[a-f\d]{6}$/i.test(v);break;
   case "multi":ok=Array.isArray(v)&&v.every(x=>f.choices.includes(x))&&new Set(v).size===v.length;break;
   case "numbers":ok=Array.isArray(v)&&v.length===f.length&&v.every(x=>int(x,f.min,f.max));break;
   case "bounds":ok=Array.isArray(v)&&v.length===3&&v.every(x=>Array.isArray(x)&&x.length===2&&int(x[0],1,99)&&int(x[1],2,100)&&x[0]<x[1]);break;
  }
  fail(ok,"Invalid value: "+path);
 }
 for(const [g,fields] of Object.entries(spec.settings)){
  fail(same(data.settings[g],fields),"Missing settings: "+g);
  for(const [k,f] of Object.entries(fields))value(data.settings[g][k],f,g+" / "+k);
 }
 for(const [col,fields] of Object.entries(spec.cards)){
  const rows=data.cards[col];fail(Array.isArray(rows)&&int(rows.length,1,10000),col+" needs 1–10,000 rows.");
  for(const [i,row] of rows.entries()){
   fail(obj(row),col+" #"+(i+1)+" invalid");
   for(const [k,f] of Object.entries(fields))value(row[k],f,col+" #"+(i+1)+" / "+k);
   for(const k of ["theme","title","text","topic","line"])if(k in row)fail(row[k].trim(),col+" #"+(i+1)+" / "+k+" is blank.");
   for(const k of Object.keys(row))fail(Object.hasOwn(fields,k)||(col==="improv"&&["source","idea"].includes(k)),"Unknown card field: "+k);
  }
 }
 const names=packs.map(p=>p.theme.trim().toLowerCase());
 fail(new Set(names).size===names.length&&names.every(n=>!["all","__proto__","constructor","prototype","tostring"].includes(n)),"Category names must be unique.");
 fail(packs.some(p=>!p.adult),"Keep a family category.");
 const cards=data.cards,topics=cards.topics.filter(c=>c.enabled);
 packs.forEach((p,i)=>{for(const mode of data.edition==="offline"?["classic","challenge","swipe"]:[null])for(const l of levels)fail(topics.some(c=>c.pack===i&&c.difficulty===l&&(!mode||c.modes.includes(mode))),"Keep one "+l+" topic in "+p.theme+(mode?" for "+mode:""))});
 for(const level of levels)for(const group of [true,false])fail(cards.personal.some(c=>c.enabled&&!c.adult&&c.group!=="After hours"&&c.difficulty===level&&(c.group==="Everyone Knows")===group),"Keep family personal templates of both kinds for "+level);
 fail(cards.personal.every(c=>c.group!=="After hours"||c.adult),"After Hours is 18+.");
 fail(cards.wild.some(c=>c.enabled&&c.difficulty!=="Extreme"),"Keep a non-Extreme Wild task.");
 fail(cards.wild.every(c=>c.memory===(c.type==="🧠 Memory")),"Set memory flag to match Wild type.");
 if(data.edition==="offline"){
  fail(new Set(data.settings.quickfire.times).size===3,"Choose three different timer shortcuts.");
  fail(["classic","beat","quickfire","improv","kids"].some(g=>data.settings[g].enabled),"Keep at least one game mode enabled.");
  fail(cards.kids.some(c=>c.enabled)&&cards.surprises.some(c=>c.enabled&&c.type!==8),"Keep kids cards and family surprises.");
  fail(cards.improv.every(c=>c.type!=="After Dark"||c.adult)&&cards.improv.some(c=>c.enabled&&!c.adult&&c.type!=="The Roast"),"Keep family Improv cards and After Dark marked 18+.");
  for(const name of ["lessons","shortRules","formats"]){
   fail(obj(data[name]),"Missing "+name);
   const orig=baseline?.[name];
   if(orig)fail(same(data[name],orig),"Invalid "+name);
   for(const [k,rows] of Object.entries(data[name])){
    fail(Array.isArray(rows)&&(!orig||rows.length===orig[k].length),"Keep original "+name+" structure.");
    if(name==="lessons")rows.forEach((row,i)=>fail(Array.isArray(row)&&(!orig||row.length===orig[k][i].length&&row[0]===orig[k][i][0])&&row.every(x=>safe(x,2000)),"Invalid lesson step."));
    else fail(rows.every(x=>safe(x,2000)),"Invalid instruction text.");
   }
  }
 }else fail(data.settings.multiplayer.hostGrace<data.settings.multiplayer.seatGrace,"Host transfer must happen before the seat expires.");
 return data;
};
