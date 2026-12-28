"use strict";
// Phase 1 • home and local preferences. No external assets required.
const partyPrefsKey="betonit.party.v2";
let rememberGroup=true;
let restoredAudio=null;
function savePartyPrefs(){
  try {
    localStorage.setItem(partyPrefsKey,JSON.stringify({
      musicEnabled,sfxEnabled,rememberGroup,
      names:rememberGroup?players.map(p=>p.name.trim().slice(0,20)):[]
    }));
  } catch { /* Private browsing can disable device storage. */ }
}
function restorePartyPrefs(){
  try {
    const saved=JSON.parse(localStorage.getItem(partyPrefsKey));
    if(!saved) return;
    musicEnabled=saved.musicEnabled!==false;
    sfxEnabled=saved.sfxEnabled!==false;
    rememberGroup=saved.rememberGroup!==false;
    if(rememberGroup && Array.isArray(saved.names) && saved.names.length && saved.names.length<=12 &&
       saved.names.every(n=>typeof n==="string")){
      players=saved.names.map((n,i)=>({...createPlayer(n.slice(0,20)||"Player "+(i+1)),avatar:AVATARS[i%AVATARS.length]}));
      setGameMode(players.length>1?"group":"solo");
    }
  } catch {}
}
function applyPartyAudio(){
  try {
    window.Sound?.setMusic?.(musicEnabled);
    window.Sound?.setSfx?.(sfxEnabled);
  } catch {}
  if(!musicEnabled)stopMusic();
  updateAudioButtons();
}
function partyIcon(id){
  const paths={
    sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
    off:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',
    settings:'<path d="M3 6h6m4 0h8M3 18h10m4 0h4M3 12h2m4 0h12"/><circle cx="11" cy="6" r="2"/><circle cx="15" cy="18" r="2"/><circle cx="7" cy="12" r="2"/>',
    guide:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3h.01"/>',
    library:'<path d="m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
    next:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>'
  };
  return '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+paths[id]+'</svg>';
}
function syncPartyAudio(){
  const b=getElement("partySound");
  if(!b)return;
  const on=musicEnabled||sfxEnabled;
  b.innerHTML=partyIcon(on?"sound":"off");
  b.setAttribute("aria-label",on?"Mute all audio":"Restore audio");
  for(const [id,value] of [["partyMusic",musicEnabled],["partyEffects",sfxEnabled],["partyNames",rememberGroup]]){
    const field=getElement(id);
    if(field)field.checked=value;
  }
}
function partyArt(mode) {
  const art={
    classic:`<path d="M38 30H14q1 37 34 38M82 30h24Q105 67 72 68" fill="none" stroke="#ffc43e" stroke-width="9"/>
      <path d="M53 68h14v20l12 7H41l12-7z" fill="#efa222"/>
      <path d="M31 22h58c-1 34-9 55-29 55S32 56 31 22" fill="url(#pclassic)"/>
      <path d="M38 29q1 24 10 33" fill="none" stroke="#fff6b0" stroke-width="5"/>
      <rect x="27" y="17" width="66" height="9" rx="4" fill="#fff2a2"/>
      <path d="m60 31 5 11 12 1-9 8 2 12-10-6-11 6 3-12-9-8 12-1z" fill="#9c5101"/>
      <rect x="35" y="92" width="50" height="13" rx="4" fill="url(#pclassic)"/>`,
    swipe:`<path d="M68 10 23 68h32l-8 43 51-65H68l15-36z" fill="#067bd4" transform="translate(2 6)"/>
      <path d="M68 10 23 68h32l-8 43 51-65H68l15-36z" fill="url(#pswipe)"/>
      <path d="M68 10 23 68l38-14 22-44z" fill="#d6ffff"/>`,
    challenge:`<g transform="rotate(-16 43 57)"><path d="M8 19q32 12 66 0v27q0 36-33 46Q8 82 8 46z" fill="#a67bff"/>
      <path d="M18 39l16 6q-13 10-16-6m28 6 16-6q-4 16-16 6M24 69q16-22 33 0-16-7-33 0" fill="#331958"/></g>
      <g transform="rotate(12 77 69)"><path d="M42 35q33 13 67 0v27q0 36-33 46-34-10-34-46z" fill="url(#pchallenge)"/>
      <path d="M51 65q8-18 19-3l-19 3m30-3q10-15 19 3l-19-3M57 74q19 9 38 0-19 35-38 0" fill="#351652"/></g>`
  };
  const stops={classic:["#fff6ac","#ffca32","#ed8a12"],swipe:["#e5ffff","#6de8ff","#2bafff"],challenge:["#fff3ff","#e3baff","#bc71ff"]}[mode];
  return `<svg class="party-art" aria-hidden="true" viewBox="0 0 120 120"><defs><linearGradient id="p${mode}" x2="1" y2=".65">${stops.map((c,i)=>'<stop offset="'+i/2+'" stop-color="'+c+'"/>').join("")}</linearGradient></defs>
    <path fill="currentColor" d="m20 4 2 6 6 2-6 2-2 6-2-6-6-2 6-2zm82 74 3 8 8 3-8 3-3 8-3-8-8-3 8-3zM15 81l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
    <g transform="rotate(9 60 60)">${art[mode]}</g></svg>`;
}
const partyModes=[
  ["classic","Classic","1–12 players","Outbid your friends. Prove you can deliver."],
  ["swipe","Quickfire","No setup","Reveal a card. Race the clock. Swipe."],
  ["challenge","Challenges","1–12 players","Act, perform and take turns under pressure."]
];
function partyMarkup(){
  return `<div id="partyHome">
  <div class="party-top"><span>ONE PHONE · 1–12 PLAYERS</span>
    <button id="partySound" type="button" aria-label="Audio"></button>
    <button type="button" data-party-panel="settings" aria-label="Settings">${partyIcon("settings")}</button>
  </div>
  <header class="party-brand">
    <div aria-hidden="true"><i>★</i><i>★</i><i>★</i></div>
    <h1>BET <em>ON IT!</em></h1><p>Big talk. Bigger pressure.</p>
  </header>
  <nav aria-label="Choose a game">${partyModes.map(([key,name,count,description])=>`
    <button type="button" data-game-mode="${key}" class="party-mode">
      ${partyArt(key)}
      <span class="party-copy"><small>${count}</small><strong>${name}</strong><span>${description}</span>
      <b>Play ${key==="classic"?"Classic":""} ${partyIcon("next")}</b></span>
    </button>`).join("")}
  </nav>
  <footer>${[["guide","How to play"],["library","Card library"],["settings","Settings"]].map(([id,title])=>'<button type="button" data-party-panel="'+id+'">'+partyIcon(id)+title+'</button>').join("")}</footer>
  <div class="party-version">BET ON IT! · v2.0</div>
  <dialog id="partyPanel" aria-labelledby="partyHeading">
    <div class="party-bar"><h2 id="partyHeading"></h2><button type="button" id="partyClose" aria-label="Close">${partyIcon("close")}</button></div>
    <div id="partyContent"></div>
  </dialog></div>`;
}
function partyLibrary(){
  const content=getElement("partyContent");
  content.innerHTML=`<p>Browse all 1,400 cards. Preview settings stay separate from your game.</p>
    <label><input id="partyAdult" type="checkbox"> Show 18+ themes here</label>
    <select id="partyPack" aria-label="Choose a deck"></select>
    <select id="partyLevel" aria-label="Difficulty"><option value="">All difficulties</option>${DIFFICULTIES.map(d=>'<option>'+d+'</option>').join("")}</select>
    <input id="partySearch" type="search" placeholder="Find a card…" aria-label="Search cards">
    <p id="partyCount" role="status"></p><div id="partyList"></div><button id="partyMore" type="button">Show more</button>`;
  const pack=getElement("partyPack"),level=getElement("partyLevel"),search=getElement("partySearch"),
    adult=getElement("partyAdult"),list=getElement("partyList"),more=getElement("partyMore");
  let rows=[],shown=0;
  function page(){
    for(const c of rows.slice(shown,shown+20)){
      const row=document.createElement("article"),title=document.createElement("small");
      title.textContent=(c.type||c.theme)+" · "+c.difficulty;
      title.style.color=LEVEL_COLOURS[c.difficulty];
      row.append(title,c.task?c.title+" — "+c.instruction+" "+c.task:c.category);
      list.appendChild(row);
      shown++;
    }
    more.hidden=shown>=rows.length;
  }
  function filter(){
    const q=search.value.trim().toLowerCase();
    rows=[...(adult.checked?THEMES:CATEGORIES).flatMap(p=>ALL_CATEGORIES[p.name]),...CHALLENGE_CARDS]
      .filter(c=>(!pack.value || (c.type||c.theme)===pack.value) && (!level.value||level.value===c.difficulty)
        && [c.type,c.theme,c.title,c.task,c.category].join(" ").toLowerCase().includes(q));
    list.replaceChildren();
    shown=0;
    setText("partyCount",rows.length===1?"1 card":rows.length+" cards");
    page();
  }
  function populate(){
    pack.replaceChildren(new Option("All decks",""));
    for(const p of adult.checked?THEMES:CATEGORIES)pack.add(new Option(p.icon+" "+p.name,p.name));
    for(const type of new Set(CHALLENGE_CARDS.map(c=>c.type)))pack.add(new Option(type,type));
    filter();
  }
  adult.onchange=populate;
  pack.onchange=level.onchange=search.oninput=filter;
  more.onclick=page;
  populate();
}
function partyPanelOpen(which){
  const panel=getElement("partyPanel"),content=getElement("partyContent");
  setText("partyHeading",{guide:"How to play",settings:"Settings",library:"Card library"}[which]);
  if(which==="library")partyLibrary();
  if(which==="guide"){
    content.innerHTML=`<h3>Classic</h3><p>Pick a difficulty. Bid aloud on how many answers you can give. The highest bidder takes the phone or hands it to a judge. Select their name, start the timer and count distinct answers. Agree your scoring before play and save the points after each round.</p>
      <p>Try it with animals. If you bid eight, can you name eight different animals before time runs out?</p>
      <h3>Quickfire</h3><p>Tap to reveal. Start the timer when ready. End it early or swipe either way to move on at any time. No player setup or automatic scoring.</p>
      <h3>Challenges</h3><p>Take turns in order. Read the task and start the timer. Completed earns one point. Either result passes play to the next person.</p>
      <h3>Special cards</h3><p>In Classic and Quickfire a surprise rule can appear. Follow the banner for that turn. In solo play set your own target.</p>`;
  }
  if(which==="settings"){
    content.innerHTML=`<label>Music <input type="checkbox" id="partyMusic"></label>
      <label>Sound effects <input type="checkbox" id="partyEffects"></label>
      <label>Remember players on this device <input type="checkbox" id="partyNames"></label>
      <p>Names are saved locally when you continue from player setup. Switch this off to erase the saved names and keep the current group for this session.</p>
      <p>Choose adult themes and Extreme difficulty inside each game.</p>`;
    syncPartyAudio();
    getElement("partyMusic").onchange=e=>{musicEnabled=e.target.checked;restoredAudio=null;applyPartyAudio();savePartyPrefs();};
    getElement("partyEffects").onchange=e=>{sfxEnabled=e.target.checked;restoredAudio=null;applyPartyAudio();savePartyPrefs();playSound("select");};
    getElement("partyNames").onchange=e=>{rememberGroup=e.target.checked;savePartyPrefs();};
  }
  panel.showModal();
  panel.scrollTop=0;
}
function installPartyHome(){
  const screen=getElement("screenWelcome");
  if(!screen || !screen.replaceChildren)return;
  const style=document.createElement("style");
  style.textContent=partyCSS;
  document.head.appendChild(style);
  screen.innerHTML=partyMarkup();
  screen.querySelectorAll("[data-party-panel]").forEach(b=>b.onclick=()=>partyPanelOpen(b.dataset.partyPanel));
  getElement("partyClose").onclick=()=>getElement("partyPanel").close();
  getElement("partyPanel").onclose=()=>getElement("partyContent").replaceChildren();
  getElement("partySound").onclick=()=>{
    if(musicEnabled||sfxEnabled){
      restoredAudio=[musicEnabled,sfxEnabled];
      musicEnabled=sfxEnabled=false;
    }else [musicEnabled,sfxEnabled]=restoredAudio||[true,true];
    applyPartyAudio();
    savePartyPrefs();
  };
  restorePartyPrefs();
  applyPartyAudio();
}

const partyCSS=`
body:has(#screenWelcome.active) .audio-bar {display:none}
#screenWelcome #partyHome {--u:clamp(11px,1.72svh,18px);font:500 15px/1.32 Arial,sans-serif;color:#f8fbff;max-width:480px;margin:auto;text-align:left}
#partyHome button {display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;background:none;border:none;padding:0;color:inherit;transition:filter .16s,transform .16s}
#partyHome button:hover {filter:brightness(1.16)}
#partyHome button:active {transform:scale(.98)}
#partyHome .party-top,#partyHome .party-bar {display:flex;align-items:center;gap:8px}
#partyHome .party-top span {margin-right:auto;letter-spacing:1.5px;color:#c2cff4;font:bold 10px Arial}
#partyHome .party-top button,#partyHome .party-bar button {width:44px;color:#dce6ff;background:#192444;border:1px solid #3c4a70;border-radius:50%}
#partyHome .party-brand {text-align:center;position:relative;padding:calc(var(--u)*2.6) 0 var(--u);isolation:isolate}
#partyHome .party-brand div {position:absolute;top:4px;left:50%;transform:translateX(-50%);display:flex;justify-content:center;z-index:-1}
#partyHome .party-brand i {font:900 18px/1.6 Arial;background:#523eb8;color:white;border:2px solid #d7baff;border-radius:8px;text-align:center;width:41px;height:54px;transform-origin:50% 92%;rotate:-25deg}
#partyHome .party-brand i:nth-child(2) {background:#ffd54d;color:#462506;rotate:0deg;margin:-4px -8px 0;z-index:1;border-color:#fff6b8}
#partyHome .party-brand i:last-child {background:#197de0;border-color:#96edff;rotate:25deg}
#partyHome .party-brand h1 {font:italic 1000 clamp(36px,13vw,65px)/1 Arial,sans-serif;letter-spacing:-.07em;margin:0;text-shadow:0 .085em #030a22,0 .125em #3a4987;-webkit-text-stroke:.035em #0e1736;white-space:nowrap}
#partyHome .party-brand em {color:#ffda40}
#partyHome .party-brand p {font:italic 700 clamp(14px,4.1vw,18px) Arial;letter-spacing:.25px;margin:11px 0 4px;color:#dce6ff}
#partyHome nav {display:grid;gap:var(--u)}
#partyHome button.party-mode {--tint:#ffdb57;--a:#44351f;--b:#925810;--rim:#b77a22;display:flex;justify-content:flex-start;overflow:hidden;isolation:isolate;position:relative;width:100%;border:1px solid var(--tint);border-radius:21px;box-shadow:0 4px var(--rim),0 10px 20px #02051d55;text-align:left;padding:calc(var(--u)*1.25) 5.6%;background:radial-gradient(ellipse at 96% 50%,var(--b),transparent 63%),linear-gradient(115deg,#111936,var(--a))}
#partyHome .party-mode[data-game-mode=swipe] {--tint:#70e8ff;--a:#0f3a72;--b:#126cb7;--rim:#196a9e}
#partyHome .party-mode[data-game-mode=challenge] {--tint:#e6b1ff;--a:#391f67;--b:#7437ba;--rim:#744399}
#partyHome .party-mode::before {content:"";position:absolute;inset:0 0 0 57%;background:repeating-linear-gradient(117deg,transparent 0 12px,#ffffff0c 12px 16px);z-index:-1;clip-path:polygon(38% 0,100% 0,100% 100%,0 100%)}
#partyHome .party-art {position:absolute;right:4%;top:50%;transform:translateY(-50%);width:26%;max-height:93%;color:var(--tint);filter:drop-shadow(0 6px 1px #03091e55)}
#partyHome .party-copy {display:grid;gap:4px;width:70%}
#partyHome .party-copy small {text-transform:uppercase;color:var(--tint);font:bold 10px Arial;letter-spacing:1.3px}
#partyHome .party-copy strong {font:italic 1000 clamp(20px,6.5vw,31px)/1.04 Arial;letter-spacing:-.05em;text-transform:uppercase}
#partyHome .party-copy span {font:500 clamp(13px,3.6vw,16px)/1.3 Arial;color:#f3f5ff;text-wrap:pretty}
#partyHome .party-copy b {color:var(--tint);font:900 12px Arial;text-transform:uppercase;display:flex;gap:6px;align-items:center}
#partyHome .party-mode:first-child {padding-block:calc(var(--u)*1.6)}
#partyHome .party-mode:first-child strong {font-size:clamp(30px,9vw,43px)}
#partyHome .party-mode:first-child .party-art {width:33%;right:1%}
#partyHome .party-mode:first-child b {width:max-content;color:#131832;background:var(--tint);padding:7px 13px;margin-top:5px;border-radius:10px;box-shadow:0 3px #bf8118}
#partyHome footer {display:flex;justify-content:space-around;gap:4px;margin:calc(var(--u)*1.3) 0 9px}
#partyHome footer button {flex:1;flex-direction:column;color:#d5ddff;font:700 12px Arial;padding-block:5px}
#partyHome .party-version {text-align:center;font:700 10px Arial;letter-spacing:1.5px;color:#9faad2}
#partyPanel {width:min(440px,93vw);max-height:86svh;margin:auto;background:#111b37;color:#f9fbff;overscroll-behavior:contain;border:1px solid #687cb5;padding:0;border-radius:22px;box-shadow:0 18px 60px #0008}
#partyPanel::backdrop {background:#060921d9;backdrop-filter:blur(6px)}
#partyPanel .party-bar {position:sticky;top:0;padding:12px 16px;justify-content:space-between;background:#1b284a;z-index:2}
#partyPanel h2,#partyPanel h3 {margin:0;color:#ffda55;font:italic 900 22px Arial}
#partyPanel h3 {font-size:18px}
#partyContent {padding:18px;line-height:1.48}
#partyContent p {margin:6px 0 16px;color:#c2d1f2}
#partyContent label {display:flex;gap:12px;align-items:center;justify-content:space-between;min-height:54px;border-bottom:1px solid #39456a;font-weight:bold}
#partyContent input[type=checkbox] {appearance:auto;width:23px;height:23px;flex:none;accent-color:#ffdb4a}
#partyContent select,#partyContent input[type=search],#partyContent button {width:100%;padding:10px;border:1px solid #526999;background:#19284a;color:white;border-radius:11px;font-size:16px;margin-top:9px}
#partyList article {padding:13px 0;border-top:1px solid #39456a;overflow-wrap:anywhere}
#partyList small {display:block;margin-bottom:5px;font-weight:bold}
:is(#rulesBackBtn,#swipeRulesBackBtn,#challengeRulesBackBtn,#playersBackBtn,#optionsBackBtn,#confirmBackBtn) {min-height:44px;color:#cfdeff;font-weight:bold}
@media(max-height:740px),(max-width:350px){
 #screenWelcome #partyHome {--u:10px}
 #partyHome .party-brand {padding-top:32px}
 #partyHome .party-copy {gap:3px}
 #partyHome .party-mode:not(:first-child) b {position:absolute;right:4%;bottom:3px;font-size:10px}
 #partyHome .party-mode:not(:first-child) .party-art {max-height:68%;top:40%}
 #partyHome .party-top span {letter-spacing:.6px}
}
@media(prefers-reduced-motion:no-preference){
 #partyHome .party-brand i {animation:partyFloat 4s ease-in-out infinite alternate}
 #partyHome .party-brand i:nth-child(2) {animation-delay:-2s}
 #partyHome .party-mode {animation:partyArrive .32s ease-out backwards}
 #partyHome .party-mode:nth-child(2) {animation-delay:.06s}
 #partyHome .party-mode:nth-child(3) {animation-delay:.12s}
 @keyframes partyFloat {to{transform:translateY(-4px) rotate(4deg)}}
 @keyframes partyArrive {from{opacity:0;transform:translateY(10px)}}
}
@media(prefers-reduced-motion:reduce){.screen.active,#partyHome * {animation:none!important;transition:none!important}html{scroll-behavior:auto}}
`;
