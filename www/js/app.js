/* QORǴAN – интерфейс */
(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};

/* ---------- state ---------- */
const KEY="zandybil_v1";
const DEF={lang:"kk",theme:"light",xp:0,games:0,best:0,badges:[],bm:[],notes:{},hist:[],chk:[],key:"",model:"claude-sonnet-5-5",chat:[],irac:{},users:[],me:null,reqs:[],skin:"classic"};
let S; try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY)||"{}"));}catch(e){S={...DEF};}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
const T=k=>(I18N[S.lang]||I18N.kk)[k]??k;
const L=()=>S.lang;
const artW=n=>S.lang==="kk"?`${n}-бап`:S.lang==="en"?`Article ${n}`:`Статья ${n}`;

const TL={а:"a",ә:"a",б:"b",в:"v",г:"g",ғ:"g",д:"d",е:"e",ё:"yo",ж:"zh",з:"z",и:"i",й:"y",к:"k",қ:"q",л:"l",м:"m",н:"n",ң:"ng",о:"o",ө:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ұ:"u",ү:"u",ф:"f",х:"kh",һ:"h",ц:"ts",ч:"ch",ш:"sh",щ:"shch",ъ:"",ы:"y",і:"i",ь:"",э:"e",ю:"yu",я:"ya"};
const lat=str=>S.lang!=="en"?str:String(str).replace(/[\u0400-\u04FF]/g,ch=>{const l=ch.toLowerCase(),t=TL[l];if(t===undefined)return ch;return ch===l?t:(t.charAt(0).toUpperCase()+t.slice(1));});
const tr=(kk,ru)=>S.lang==="kk"?kk:S.lang==="en"?((window.EN_STR||{})[ru]||ru):ru;

function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("show"),1800);}
async function copy(txt){try{await navigator.clipboard.writeText(txt);}catch(e){const ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();}toast(T("copied"));}
function download(name,txt){const b=new Blob([txt],{type:"text/plain;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}

const mascot=(sz=64)=>`<svg class="mascot" width="${sz}" height="${sz}" viewBox="0 0 64 64" aria-hidden="true">
 <defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00AFCA"/><stop offset="1" stop-color="#0077B6"/></linearGradient></defs>
 <rect x="8" y="16" width="48" height="40" rx="18" fill="url(#mg)"/>
 <path d="M14 20 Q32 2 50 20 Z" fill="#FEC50C"/><circle cx="32" cy="7" r="3" fill="#FEC50C"/>
 <path d="M18 19 q4-3 8 0 q4-3 8 0 q4-3 8 0 q4-3 8 0" stroke="#C98F00" stroke-width="1.5" fill="none"/>
 <rect x="15" y="27" width="34" height="18" rx="9" fill="#fff"/>
 <circle cx="25" cy="36" r="4" fill="#0B1B2B"/><circle cx="39" cy="36" r="4" fill="#0B1B2B"/>
 <circle cx="26.3" cy="34.6" r="1.3" fill="#fff"/><circle cx="40.3" cy="34.6" r="1.3" fill="#fff"/>
 <path d="M27 50 q5 4 10 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
 <circle cx="8" cy="36" r="4" fill="#FEC50C"/><circle cx="56" cy="36" r="4" fill="#FEC50C"/></svg>`;
const ornament=`<svg class="orn" viewBox="0 0 200 200" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M100 20c-30 0-40 30-20 45s30-5 20-15M100 20c30 0 40 30 20 45s-30-5-20-15M100 180c-30 0-40-30-20-45s30 5 20 15M100 180c30 0 40-30 20-45s-30 5-20 15M20 100c0-30 30-40 45-20s-5 30-15 20M20 100c0 30 30 40 45 20s-5-30-15-20M180 100c0-30-30-40-45-20s5 30 15 20M180 100c0 30-30 40-45 20s5-30 15-20"/><circle cx="100" cy="100" r="16"/></svg>`;

/* ---------- routes ---------- */
const ROUTES=[
 {id:"home",ic:"home",n:"nav_home",b:"bn_home",r:home,nav:1},
 {id:"situation",ic:"compass",n:"nav_sit",b:"bn_sit",r:situation,d:"sit_p",nav:1},
 {id:"assistant",ic:"chat",n:"nav_ai",b:"bn_ai",r:assistant,d:"f_ai_d",nav:1},
 {id:"lawyers",ic:"users",n:"nav_law",b:"bn_law",r:lawyers,d:"p_text",nav:1},
 {id:"check",ic:"shield",n:"nav_check",b:"bn_check",r:check,d:"chk_p",nav:1},
 {id:"laws",ic:"book",n:"nav_laws",r:laws,d:"laws_p",nav:1},
 {id:"game",ic:"game",n:"nav_game",b:"bn_game",r:game,d:"game_p",nav:1},
 {id:"student",ic:"cap",n:"nav_student",r:student,d:"stu_p"},
 {id:"account",ic:"key",n:"nav_acc",r:account,d:"kz_only"},
 {id:"about",ic:"info",n:"nav_about",r:about,d:"f_about_d"}
];
let stopCam=()=>{};
const BANDSEED={lawyers:13,account:19,situation:3,assistant:11,check:5,game:17,laws:7,student:23,about:31};
function route(){
  stopCam(); clearInterval(G.timer); closeModal();
  const id=(location.hash.replace("#","").split("?")[0])||"home";
  const R=ROUTES.find(r=>r.id===id)||ROUTES[0];
  $("#topnav").innerHTML=ROUTES.filter(r=>r.nav).map(r=>`<a href="#${r.id}" class="${r.id===R.id?"active":""}">${T(r.n)}</a>`).join("")+`<a href="#account" class="${R.id==="account"?"active":""}">${ICONS.key} ${esc(curUser()?curUser().name.split(" ")[0]:T("nav_acc"))}</a>`;
  $("#hdrcta").textContent=T("cta");
  $("#bottomnav").innerHTML=ROUTES.filter(r=>r.b).map(r=>`<a href="#${r.id}" class="${r.id===R.id?"active":""}">${ICONS[r.ic]}${T(r.b)}</a>`).join("");
  $$("#langs button").forEach(b=>b.classList.toggle("on",b.dataset.l===S.lang));
  $("#themebtn").innerHTML=S.theme==="dark"?ICONS.sun:ICONS.moon;
  document.documentElement.lang=S.lang;
  document.title=(R.id==="home"?"QORǴAN – ":T(R.n)+" · QORǴAN – ")+(tr("Құқықтық қорған","Правовая защита"));
  footer();
  const v=$("#view"); v.innerHTML="";
  if(R.id==="home"){R.r(v);}
  else{
    v.innerHTML=`<section class="band">${libSVG(BANDSEED[R.id]||5)}${photo(R.id==="lawyers"||R.id==="account"?"gavel":"band",1600)}<div class="shade"></div><div class="wrap"><div class="crumb"><a href="#home">QORǴAN</a> / ${T(R.n)}</div><h1>${T(R.n)}</h1><p>${T(R.d)}</p></div></section><div class="wrap view-in" id="pg"></div>`;
    const pg=$("#pg"); R.r(pg);
    const fc=pg.firstElementChild;
    if(fc&&fc.classList.contains("card")){const h=fc.querySelector(":scope > h2");if(h){const n=h.nextElementSibling;h.remove();if(n&&n.matches("p.muted"))n.remove();}}
  }
  window.scrollTo(0,0); onScroll();
}
function onScroll(){$("#hdr").classList.toggle("solid",scrollY>40);}
window.addEventListener("scroll",onScroll,{passive:true});
function footer(){
  const kk=S.lang==="kk";
  $("#ftr").innerHTML=`<div class="wrap"><div class="fgrid">
   <div><a class="logo" href="#home" style="display:flex"><span class="logo-mark">${ICONS.scales}</span><span class="logo-t">QOR<b>ǴAN</b></span></a>
    <p style="margin-top:14px;max-width:340px">${tr("Заңды қарапайым тілмен түсіндіретін құқықтық көмекші. ORTAQ 2026 – «Жауапкершілік аумағы» байқауының жобасы.","Правовой помощник, объясняющий закон простым языком. Проект конкурса ORTAQ 2026 – «Территория ответственности».")}</p></div>
   <div><h4>${T("menu")}</h4>${ROUTES.slice(1).map(r=>`<a href="#${r.id}">${T(r.n)}</a>`).join("")}</div>
   <div><h4>${T("hotlines")}</h4>${CONTACTS.slice(0,5).map(c=>`<a href="tel:${c.num}"><b style="color:#7DB4E8">${c.num}</b> · ${c[L()]}</a>`).join("")}<a href="https://adilet.zan.kz" target="_blank" rel="noopener">adilet.zan.kz ↗</a></div>
  </div><div class="copy"><span>© 2026 QORǴAN · ${tr("Құқықтық сауаттылық және цифрлық қауіпсіздік","Правовая грамотность и цифровая безопасность")}</span><span>${T("src")}: <a href="${CONST_SOURCE}" target="_blank" rel="noopener" style="display:inline">akorda.kz</a></span></div></div>`;
}

/* ---------- article card ---------- */
function artCard(a,opts={}){
  const sec=SECTIONS.find(s=>s.id===a.s), on=S.bm.includes(a.n);
  let body=esc(a.x[L()]).replace(/ (\d+\)) /g,"\n$1 ");
  let title=esc(a.t[L()]);
  if(opts.hl){const words=opts.hl.split(/\s+/).filter(w=>w.length>2&&!/^\d+$/.test(w)).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));
    if(words.length){const re=new RegExp("("+words.join("|")+")","gi");body=body.replace(re,"<mark>$1</mark>");title=title.replace(re,"<mark>$1</mark>");}}
  return `<div class="art" data-n="${a.n}">
   <div class="hd"><div class="num">${a.n}<small>${tr("бап","ст.")}</small></div>
   <div style="flex:1;min-width:0"><h3>${title}</h3><span class="tag">${sec.roman} · ${esc(sec[L()])}</span></div></div>
   <div class="body">${body}</div>
   <div class="acts">
    <button class="btn sm ${on?"gold":"line"}" data-act="bm">${ICONS.star} ${on?"★":""} ${T("bm1")}</button>
    <button class="btn sm line" data-act="note">${ICONS.note} ${T("note")}</button>
    <button class="btn sm line" data-act="cite">${ICONS.copy} ${T("cite")}</button>
    <a class="btn sm line" href="${CONST_SOURCE}" target="_blank" rel="noopener">${ICONS.out} ${T("official")}</a>
   </div>
   <div class="notewrap" ${S.notes[a.n]?"":"hidden"}><textarea class="note" placeholder="${T("note_ph")}">${esc(S.notes[a.n]||"")}</textarea></div>
  </div>`;
}
function citeText(n,pt){const a=ARTICLES.find(x=>x.n==n);
  return S.lang==="kk"?`Қазақстан Республикасының Конституциясы (2026 ж. 1 шілдеден күшіне енген), ${n}-бап${pt?`, ${pt}-тармақ`:""} («${a.t.kk}»).`
   :S.lang==="en"?`Constitution of the Republic of Kazakhstan (in force since 1 July 2026), Art. ${n}${pt?`, para. ${pt}`:""} (“${a.t.en}”).`
   :`Конституция Республики Казахстан (вступила в силу 1 июля 2026 г.), ст. ${n}${pt?`, п. ${pt}`:""} («${a.t.ru}»).`;}
function bindArts(root){
  root.addEventListener("click",e=>{
    const b=e.target.closest("[data-act]"); if(!b) return; const card=b.closest(".art"); const n=+card.dataset.n;
    if(b.dataset.act==="bm"){const i=S.bm.indexOf(n); if(i>=0)S.bm.splice(i,1); else S.bm.push(n); save();
      const on=S.bm.includes(n); b.className="btn sm "+(on?"gold":"line"); b.innerHTML=`${ICONS.star} ${on?"★":""} ${T("bm1")}`; toast(on?"★":"☆");}
    if(b.dataset.act==="note"){const w=$(".notewrap",card); w.hidden=!w.hidden; if(!w.hidden)$("textarea",w).focus();}
    if(b.dataset.act==="cite") copy(citeText(n));
  });
  root.addEventListener("input",e=>{if(e.target.classList.contains("note")){const n=+e.target.closest(".art").dataset.n; const v=e.target.value.trim(); if(v)S.notes[n]=v; else delete S.notes[n]; save();}});
}

/* ================= HOME ================= */
function home(v){
  const kk=S.lang==="kk";
  const areas=[["situation","compass","a1"],["lawyers","users","a2"],["check","shield","a3"],["laws","book","a4"]];
  const top=allLawyers().slice(0,3);
  const quotes=[[1,tr("Адамның өмірі, құқықтары мен бостандықтары – мемлекеттің ең жоғары құндылығы.","Жизнь человека, его права и свободы – высшая ценность государства.")],
    [12,tr("Әркімнің білікті заң көмегін алуға құқығы бар.","Каждый имеет право на квалифицированную юридическую помощь.")],
    [19,tr("Адам соттың айыптау үкімі заңды күшіне енгенге дейін кінәсіз деп есептеледі.","Лицо считается невиновным, пока обвинительный приговор суда не вступил в силу.")]];
  v.innerHTML=`
  <section class="hero">${HERO_SVG}${photo("hero",1900)}<div class="shade"></div><div class="wrap">
    <span class="label">${T("h_label")}</span>
    <h1>${T("h_title")}</h1><p>${T("h_p")}</p>
    <form class="ask" id="heroask"><input type="text" id="heroq" placeholder="${T("hero_ph")}" autocomplete="off"><button class="btn primary" type="submit">${T("analyze")} ${ICONS.arrow}</button></form>
    <div class="row" style="margin-top:18px"><a class="btn cta" href="#lawyers">${T("cta")}</a><a class="btn outline-w" href="#situation">${T("h_btn2")}</a></div>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="intro"><span class="label">QORǴAN</span><h2>${T("i_title")}</h2><p>${T("i_p")}</p></div>
    <div class="courtwrap">${COURT_SVG}${photo("court",1600,"")}</div>
  </div></section>

  <section class="sec alt"><div class="wrap">
    <div class="center"><span class="label">${T("a_label")}</span><h2>${T("a_title")}</h2></div>
    <div class="areas">${areas.map(([id,ic,k],i)=>`<a class="area" href="#${id}"><div class="img">${cardArt(ic,i)}${photo("a"+(i+1),700,"")}</div><div class="no">0${i+1}</div><h3>${T(k)}</h3><p>${T(k+"d")}</p></a>`).join("")}</div>
    <div class="center" style="margin-top:36px"><a class="btn primary" href="#laws">${T("a_btn")}</a></div>
  </div></section>

  <section class="darkband green">${photo("building",1600)}<div class="shade green"></div><div class="wrap partners">
    <div><span class="label">${T("p_label")}</span><h2>${T("p_title")}</h2></div>
    <div><p>${T("p_text")}</p><div class="row" style="margin-top:18px"><a class="btn white" href="#lawyers">${T("p_btn1")}</a><a class="btn outline-w" href="#account" data-reg="lawyer">${T("p_btn2")}</a></div></div>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="row between" style="align-items:flex-end;margin-bottom:30px"><div><span class="label">${T("l_label")}</span><h2 style="margin:0">${T("l_title")}</h2></div><a class="btn line" href="#lawyers">${T("p_btn1")} ${ICONS.arrow}</a></div>
    <div class="lawyers" id="toplaw">${top.map(lawCard).join("")}</div>
    <p class="small muted" style="margin-top:16px">${T("demo_note")}</p>
  </div></section>

  <section class="darkband">${libSVG(42)}${photo("justice",1600)}<div class="shade full"></div><div class="wrap">
    <span class="label">${T("q_label")}</span>
    <div class="quotes" style="margin-top:14px">${quotes.map(([n,q])=>`<div class="quote"><q>${esc(q)}</q><span>${artW(n)}</span></div>`).join("")}</div>
  </div></section>

  <section class="sec alt"><div class="wrap aid">
    <div><span class="label">${T("aid_label")}</span><h2>${T("aid_title")}</h2><p class="muted">${T("aid_p")}</p>
      <a class="btn line" href="https://egov.kz/cms/ru/articles/freelegalaid05" target="_blank" rel="noopener">egov.kz ${ICONS.out}</a></div>
    <ul>${T("aid_list").map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
  </div></section>

  <section class="sec"><div class="wrap contactgrid">
    <div><span class="label">${T("c_label")}</span><h2>${T("c_title")}</h2><p class="muted">${T("c_p")}</p>
      ${CONTACTS.slice(0,5).map(c=>`<a class="contact" href="tel:${c.num}"><b>${c.num}</b><span>${c[L()]}</span></a>`).join("")}
      <p class="disclaimer" style="margin-top:20px">${T("kz_only")} ${T("disclaimer")}</p></div>
    <div class="card" style="padding:30px">${reqForm("any")}</div>
  </div></section>`;
  $("#heroask").onsubmit=e=>{e.preventDefault();const q=$("#heroq").value.trim();if(!q)return;sessionStorage.setItem("zandybil_q",q);location.hash="situation";};
  bindLawCards(v); bindReqForm(v);
  $$('[data-reg]',v).forEach(a=>a.addEventListener("click",()=>sessionStorage.setItem("zb_reg","lawyer")));
}

/* ================= LAWYERS ================= */
const hashTone=s=>[...String(s)].reduce((a,c)=>a+c.charCodeAt(0),0)%8;
function allLawyers(){
  const reg=(S.users||[]).filter(u=>u.role==="lawyer").map(u=>({id:u.id,type:u.type,name:u.name,city:u.city,exp:+u.exp||0,langs:u.langs||"",specs:u.specs||[],tone:hashTone(u.id),
    price:{kk:u.price||"—",ru:u.price||"—"},bio:{kk:u.bio||"",ru:u.bio||""},cases:(u.cases||[]).map(c=>({y:c.y,kk:c.t,ru:c.t})),lic:u.lic,status:u.verified?"ok":"pend"}));
  return [...reg,...DEMO_LAWYERS.map(d=>({...d,status:"demo"}))];
}
const catName=id=>{const c=CATEGORIES.find(x=>x.id===id);return c?c.t[L()]:id;};
const flagHtml=st=>`<span class="flag ${st}">${T("st_"+st)}</span>`;
function lawCard(l){
  return `<div class="lcard" data-law="${esc(l.id)}" tabindex="0"><div class="ph">${portraitSVG(l.name,l.tone,lat(l.name))}<span class="flag-wrap" style="position:absolute;left:12px;top:12px">${flagHtml(l.status)}</span></div>
   <div class="bd"><span class="role">${T("t_"+l.type)} · ${esc(lat(l.city))}</span><h3>${esc(lat(l.name))}</h3>
   <div class="meta">${l.exp} ${T("exp_y")}</div>
   <div class="specs">${l.specs.slice(0,3).map(s=>`<span class="tag">${esc(catName(s))}</span>`).join("")}</div>
   ${l.cases.length?`<div class="win"><b>${l.cases.length}</b> · ${esc(l.cases[0][L()])}</div>`:""}</div></div>`;
}
function bindLawCards(root){
  $$(".lcard",root).forEach(c=>{const open=()=>lawProfile(c.dataset.law);c.onclick=open;c.onkeydown=e=>{if(e.key==="Enter")open();};});
}
function lawProfile(id){
  const l=allLawyers().find(x=>x.id===id); if(!l)return;
  openModal(`<div class="profile"><div class="ph">${portraitSVG(l.name,l.tone,lat(l.name))}</div>
   <div><div class="row">${flagHtml(l.status)}<span class="role small" style="color:var(--gold-d);font-weight:600">${T("t_"+l.type)}</span></div>
   <h2 style="margin:8px 0 4px">${esc(lat(l.name))}</h2><p class="muted" style="margin:0 0 10px">${esc(lat(l.city))} · ${l.exp} ${T("exp_y")} · ${T("langs")}: ${esc(l.langs)}</p>
   <div class="specs">${l.specs.map(s=>`<span class="tag">${esc(catName(s))}</span>`).join("")}</div>
   <p style="margin-top:14px">${esc(l.bio[L()])}</p>
   <p class="small"><b>${T("price")}:</b> ${esc(l.price[L()])}${l.lic?` · <b>${T("lic")}:</b> ${esc(l.lic)}`:""}</p>
   ${l.cases.length?`<h3 style="margin-top:16px">${T("wins")}</h3><ul class="caselist">${l.cases.map(c=>`<li>${esc(c[L()])} <small>· ${esc(c.y)}</small></li>`).join("")}</ul>`:""}
   ${l.status==="demo"?`<p class="small muted">${T("demo_note")}</p>`:""}
   </div></div><hr class="sep"><h3>${T("l_ask")}</h3>${reqForm(l.id)}
   <div class="row" style="margin-top:14px"><button class="btn line" id="mc">${T("close")}</button></div>`,true);
  $("#mc").onclick=closeModal; const sel=$("#modalbox select[name=cat]"); if(sel&&l.specs[0])sel.value=l.specs[0]; bindReqForm($("#modalbox"));
}
function reqForm(to){
  const me=curUser(); const nm=(me&&me.name||"").split(" ");
  return `<form class="form reqform" data-to="${esc(to)}">
   <div><label>${T("f_first")} *</label><input type="text" name="first" required value="${esc(nm[0]||"")}"></div>
   <div><label>${T("f_last")}</label><input type="text" name="last" value="${esc(nm.slice(1).join(" "))}"></div>
   <div><label>${T("f_phone")} *</label><input type="text" name="phone" required inputmode="tel" placeholder="+7 7__ ___ __ __" value="${esc(me&&me.phone||"")}"></div>
   <div><label>${T("f_email")}</label><input type="text" name="email" inputmode="email" value="${esc(me&&me.email||"")}"></div>
   <div class="full"><label>${T("f_area")}</label><select name="cat">${CATEGORIES.map(c=>`<option value="${c.id}">${c.t[L()]}</option>`).join("")}</select></div>
   <div class="full"><label>${T("f_msg")} *</label><textarea name="msg" required></textarea></div>
   <label class="full small" style="display:flex;gap:8px;align-items:flex-start;font-weight:400"><input type="checkbox" name="ok" required style="margin-top:4px"> ${T("f_consent")}</label>
   <div class="full"><button class="btn primary" type="submit">${T("f_send")}</button></div></form>`;
}
function bindReqForm(root){
  $$(".reqform",root).forEach(f=>f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));
    if(!/^\+?[78][\d\s()-]{9,}$/.test(d.phone.trim())){f.phone.focus();toast(tr("Қазақстандық нөмір енгізіңіз (+7…)","Введите казахстанский номер (+7…)"));return;}
    const me=curUser();
    S.reqs=[{id:"r"+Date.now(),to:f.dataset.to,from:me?me.id:null,name:(d.first+" "+(d.last||"")).trim(),phone:d.phone,email:d.email,cat:d.cat,msg:d.msg,date:Date.now(),status:"new"},...(S.reqs||[])];save();
    f.outerHTML=`<div class="ok-msg">✓ ${T("f_sent")}</div>`;});
}
function lawyers(v){
  v.innerHTML=`<div class="filters"><input type="search" id="lf_q" placeholder="${T("l_search")}">
   <select id="lf_c"><option value="">${T("l_city")}</option>${KZ_CITIES.map(c=>`<option value="${c}">${lat(c)}</option>`).join("")}</select>
   <select id="lf_s"><option value="">${T("l_spec")}</option>${CATEGORIES.map(c=>`<option value="${c.id}">${c.t[L()]}</option>`).join("")}</select>
   <select id="lf_t"><option value="">${T("l_type")}</option><option value="adv">${T("t_adv")}</option><option value="cons">${T("t_cons")}</option></select></div>
   <div class="lawyers" id="llist"></div>
   <div class="grid g2" style="margin-top:40px"><div class="card"><h3>${T("p_btn2")}</h3><p class="muted small">${T("l_verify")}</p><a class="btn cta" href="#account" id="toreg">${T("acc_reg")}</a></div>
   <div class="card"><h3>${tr("Ескерту","Важно")}</h3><p class="muted small">${T("demo_note")} ${T("kz_only")}</p></div></div>`;
  $("#toreg").onclick=()=>sessionStorage.setItem("zb_reg","lawyer");
  const draw=()=>{const q=$("#lf_q").value.toLowerCase().trim(),c=$("#lf_c").value,s=$("#lf_s").value,t=$("#lf_t").value;
    let list=allLawyers().filter(l=>(!c||l.city===c)&&(!s||l.specs.includes(s))&&(!t||l.type===t));
    if(q){const an=Engine.analyze(q).cats.map(x=>x.id);list=list.filter(l=>(l.name+" "+l.bio.kk+" "+l.bio.ru+" "+l.specs.map(catName).join(" ")).toLowerCase().includes(q)||l.specs.some(x=>an.includes(x)));}
    $("#llist").innerHTML=list.map(lawCard).join("")||`<div class="empty" style="grid-column:1/-1">${T("l_none")}</div>`; bindLawCards($("#llist"));};
  ["lf_q","lf_c","lf_s","lf_t"].forEach(id=>$("#"+id).oninput=draw); draw();
}

/* ================= ACCOUNT ================= */
const curUser=()=>(S.users||[]).find(u=>u.id===S.me)||null;
async function hashPass(p){try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("zb:"+p));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");}catch(e){let h=5381;for(const ch of "zb:"+p)h=((h<<5)+h+ch.charCodeAt(0))|0;return "x"+(h>>>0).toString(16);}}
function account(v){
  const me=curUser();
  if(!me) return authView(v);
  const isLaw=me.role==="lawyer";
  const mine=(S.reqs||[]).filter(r=>isLaw?r.to===me.id:r.from===me.id);
  const stTxt=s=>({new:isLaw?T("rq_new"):T("rq_sent"),accepted:T("rq_acc"),declined:T("rq_dec")}[s]||s);
  const toName=id=>id==="any"?T("rq_any"):(allLawyers().find(l=>l.id===id)||{}).name||"—";
  v.innerHTML=`<div class="grid" style="grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:30px" id="accgrid">
   <div class="card"><span class="label">${T("acc_hello")}</span><h2 style="margin:0 0 6px">${esc(me.name)}</h2>
    <p class="muted" style="margin:0">${isLaw?T("t_"+me.type)+" · ":""}${esc(me.city)} · ${esc(me.email)}</p>
    ${isLaw?`<p style="margin-top:12px">${flagHtml(me.verified?"ok":"pend")}</p><p class="small muted">${T("l_verify")}</p>`:""}
    <div class="row" style="margin-top:16px">${isLaw?`<button class="btn primary" id="edit">${T("acc_edit")}</button>`:`<a class="btn primary" href="#lawyers">${T("p_btn1")}</a>`}<button class="btn line" id="out">${T("acc_out")}</button></div>
    <p class="disclaimer" style="margin-top:20px">${T("acc_local")}</p></div>
   <div><h2>${isLaw?T("acc_inreq"):T("acc_myreq")}</h2><div class="reqs">${mine.length?mine.map(r=>`<div class="req" data-r="${r.id}"><span class="st">${flagHtml(r.status==="accepted"?"ok":r.status==="declined"?"demo":"pend").replace(/>[^<]*</,">"+esc(stTxt(r.status))+"<")}</span>
     <b>${esc(isLaw?r.name:toName(r.to))}</b> <span class="small muted">· ${esc(catName(r.cat))} · ${new Date(r.date).toLocaleDateString()}</span>
     <p style="margin:8px 0 0">${esc(r.msg)}</p>${isLaw?`<p class="small muted" style="margin:6px 0 0">${esc(r.phone)} ${esc(r.email||"")}</p>${r.status==="new"?`<div class="row" style="margin-top:10px"><button class="btn sm primary" data-a="accepted">${T("rq_accept")}</button><button class="btn sm line" data-a="declined">${T("rq_decline")}</button></div>`:""}`:""}</div>`).join(""):`<div class="card empty">${T("acc_noreq")}</div>`}</div></div></div>`;
  if(innerWidth<820)$("#accgrid").style.gridTemplateColumns="1fr";
  $("#out").onclick=()=>{S.me=null;save();route();};
  const ed=$("#edit"); if(ed)ed.onclick=()=>{v.innerHTML="";regForm(v,"lawyer",me);};
  $$("[data-a]",v).forEach(b=>b.onclick=()=>{const id=b.closest(".req").dataset.r;const r=S.reqs.find(x=>x.id===id);r.status=b.dataset.a;save();account(v);});
}
function authView(v){
  const want=sessionStorage.getItem("zb_reg"); sessionStorage.removeItem("zb_reg");
  v.innerHTML=`<div style="max-width:760px;margin:0 auto"><div class="tabs" id="atabs"><button data-t="login">${T("acc_login")}</button><button data-t="reg">${T("acc_reg")}</button></div><div id="apane" style="margin-top:24px"></div></div>`;
  const pane=$("#apane");
  const tab=t=>{$$("#atabs button").forEach(b=>b.classList.toggle("on",b.dataset.t===t));
    if(t==="login"){pane.innerHTML=`<form class="form card" id="lg" style="padding:28px"><div class="full"><label>${T("f_email")}</label><input type="text" name="email" required></div><div class="full"><label>${T("f_pass").split(" (")[0]}</label><input type="password" name="pass" required></div><div class="full" id="lerr"></div><div class="full"><button class="btn primary">${T("acc_btn_login")}</button></div></form>`;
      $("#lg").onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));const h=await hashPass(d.pass);const u=(S.users||[]).find(x=>x.email.toLowerCase()===d.email.trim().toLowerCase()&&x.pass===h);
        if(!u){$("#lerr").innerHTML=`<p style="color:var(--bad);margin:0">${T("acc_err_login")}</p>`;return;}S.me=u.id;save();route();};}
    else{pane.innerHTML=`<p class="label">${T("acc_role")}</p><div class="roles"><div class="rolecard" data-role="client">${ICONS.users}<b>${T("r_client")}</b><span>${T("r_client_d")}</span></div><div class="rolecard" data-role="lawyer">${ICONS.scales}<b>${T("r_law")}</b><span>${T("r_law_d")}</span></div></div><div id="rform"></div>`;
      const pick=r=>{$$(".rolecard",pane).forEach(c=>c.classList.toggle("on",c.dataset.role===r));regForm($("#rform"),r);};
      $$(".rolecard",pane).forEach(c=>c.onclick=()=>pick(c.dataset.role)); pick(want||"client");}
  };
  $$("#atabs button").forEach(b=>b.onclick=()=>tab(b.dataset.t)); tab(want?"reg":"login");
}
function regForm(box,role,edit){
  const e=edit||{}; const law=role==="lawyer";
  box.innerHTML=`<form class="form card" id="rg" style="padding:28px">
   <div class="full"><label>${T("f_name")} *</label><input type="text" name="name" required value="${esc(e.name||"")}"></div>
   <div><label>${T("f_phone")} *</label><input type="text" name="phone" required inputmode="tel" placeholder="+7 7__ ___ __ __" value="${esc(e.phone||"")}"></div>
   <div><label>${T("f_email")} *</label><input type="text" name="email" required inputmode="email" value="${esc(e.email||"")}" ${edit?"readonly":""}></div>
   <div><label>${T("f_city")} *</label><select name="city">${KZ_CITIES.map(c=>`<option value="${c}" ${c===e.city?"selected":""}>${lat(c)}</option>`).join("")}</select></div>
   ${edit?"":`<div><label>${T("f_pass")} *</label><input type="password" name="pass" required minlength="6"></div>`}
   ${law?`<div><label>${T("f_type")} *</label><select name="type"><option value="adv" ${e.type==="adv"?"selected":""}>${T("t_adv")}</option><option value="cons" ${e.type==="cons"?"selected":""}>${T("t_cons")}</option></select></div>
   <div><label>${T("f_exp")} *</label><input type="text" name="exp" inputmode="numeric" required value="${esc(e.exp||"")}"></div>
   <div class="full"><label>${T("f_lic")} *</label><input type="text" name="lic" required value="${esc(e.lic||"")}"></div>
   <div class="full"><label>${T("f_specs")} *</label><div class="checks">${CATEGORIES.map(c=>`<label><input type="checkbox" name="spec" value="${c.id}" ${(e.specs||[]).includes(c.id)?"checked":""}> ${c.t[L()]}</label>`).join("")}</div></div>
   <div><label>${T("f_langs")}</label><input type="text" name="langs" value="${esc(e.langs||"қаз, рус")}"></div>
   <div><label>${T("f_price")}</label><input type="text" name="price" value="${esc(e.price||"")}" placeholder="10 000 ₸"></div>
   <div class="full"><label>${T("f_bio")}</label><textarea name="bio" style="min-height:90px">${esc(e.bio||"")}</textarea></div>
   <div class="full casesed"><label>${T("f_cases")}</label><div id="cases"></div><button type="button" class="btn sm line" id="addc">${T("f_addcase")}</button></div>`:""}
   <label class="full small" style="display:flex;gap:8px;align-items:flex-start;font-weight:400"><input type="checkbox" name="ok" required ${edit?"checked":""} style="margin-top:4px"> ${T("f_consent")}</label>
   <div class="full" id="rerr"></div>
   <div class="full"><button class="btn primary">${edit?T("acc_save"):T("acc_btn_reg")}</button></div></form>`;
  if(law){const cs=$("#cases",box);const add=(c={})=>{const d=document.createElement("div");d.className="row";d.innerHTML=`<input type="text" class="cy" placeholder="${T("f_year")}" style="max-width:90px" value="${esc(c.y||"")}"><input type="text" class="ct" placeholder="${T("f_case")}" value="${esc(c.t||"")}"><button type="button" class="iconbtn">${ICONS.trash}</button>`;$("button",d).onclick=()=>d.remove();cs.appendChild(d);};
    (e.cases&&e.cases.length?e.cases:[{}]).forEach(add); $("#addc",box).onclick=()=>add();}
  $("#rg",box).onsubmit=async ev=>{ev.preventDefault();const f=ev.target;const d=Object.fromEntries(new FormData(f));const err=m=>$("#rerr",box).innerHTML=`<p style="color:var(--bad);margin:0">${m}</p>`;
    if(!/^\+?[78][\d\s()-]{9,}$/.test(d.phone.trim()))return err(tr("Қазақстандық телефон нөмірін енгізіңіз (+7…)","Введите казахстанский номер телефона (+7…)"));
    if(!/^\S+@\S+\.\S+$/.test(d.email.trim()))return err(T("acc_err_fill"));
    const specs=$$('input[name=spec]:checked',f).map(x=>x.value);
    if(law&&!specs.length)return err(T("acc_err_fill"));
    const cases=law?$$("#cases .row",box).map(r=>({y:$(".cy",r).value.trim(),t:$(".ct",r).value.trim()})).filter(c=>c.t):[];
    const data={name:d.name.trim(),phone:d.phone.trim(),city:d.city,...(law?{type:d.type,exp:d.exp,lic:d.lic.trim(),specs,langs:d.langs,price:d.price,bio:d.bio,cases}:{})};
    S.users=S.users||[];
    if(edit){Object.assign(edit,data);save();toast(T("saved"));route();return;}
    if(S.users.some(u=>u.email.toLowerCase()===d.email.trim().toLowerCase()))return err(T("acc_err_exists"));
    const u={id:"u"+Date.now(),role,email:d.email.trim(),pass:await hashPass(d.pass),verified:false,created:Date.now(),...data};
    S.users.push(u);S.me=u.id;save();route();};
}

/* ================= SITUATION ================= */
function situation(v){
  v.innerHTML=`
  <div class="card"><h2>🧭 ${T("sit_t")}</h2><p class="muted">${T("sit_p")}</p>
   <textarea id="sitq" placeholder="${T("sit_ph")}"></textarea>
   <div class="row" style="margin:12px 0"><span class="small muted">${T("examples")}</span>${T("ex").map(e=>`<button class="chip" data-ex="${esc(e)}">${esc(e)}</button>`).join("")}</div>
   <div class="row"><button class="btn primary" id="sitgo">${T("analyze")} ${ICONS.arrow}</button></div>
  </div>
  <div id="sitres" style="margin-top:18px"></div>
  <div class="card" style="margin-top:18px"><div class="row between"><h3>${T("history")}</h3><button class="btn sm line" id="histclr">${T("clear")}</button></div><div id="hist"></div></div>`;
  const q=$("#sitq");
  $$("[data-ex]",v).forEach(b=>b.onclick=()=>{q.value=b.dataset.ex;run();});
  $("#sitgo").onclick=run;
  q.addEventListener("keydown",e=>{if(e.key==="Enter"&&(e.ctrlKey||e.metaKey))run();});
  $("#histclr").onclick=()=>{S.hist=[];save();drawHist();};
  function drawHist(){const h=$("#hist");h.innerHTML=S.hist.length?S.hist.map((x,i)=>`<div class="row between" style="padding:8px 0;border-bottom:1px solid var(--line)"><span style="flex:1;min-width:0">${esc(x.q.slice(0,120))}</span><button class="btn sm ghost" data-h="${i}">↻</button></div>`).join(""):`<div class="empty small">—</div>`;
    $$("[data-h]",h).forEach(b=>b.onclick=()=>{q.value=S.hist[+b.dataset.h].q;run();});}
  drawHist();
  function run(){
    const text=q.value.trim(); if(!text){q.focus();return;}
    const res=Engine.analyze(text), out=$("#sitres");
    if(!res.cats.length&&!res.arts.length){out.innerHTML=`<div class="card empty">🤔 ${T("res_none")}<br><br><a class="btn primary" href="#assistant" id="toai">${T("ask_ai")}</a></div>`;$("#toai").onclick=()=>sessionStorage.setItem("zandybil_ai",text);return;}
    const c=res.cats[0];
    out.innerHTML=`<div class="grid result" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr)">
     <div class="grid" style="align-content:start">
      <div class="card"><h3>${T("res_cat")}</h3>${res.cats.map(x=>`<div class="cat"><span class="e">${x.icon}</span><b>${x.t[L()]}</b></div>`).join("")||"—"}</div>
      <div class="card"><h3>${T("res_arts")}</h3><div class="grid" id="resarts">${res.arts.map(a=>artCard(a)).join("")}</div></div>
     </div>
     <div class="grid" style="align-content:start">
      ${c?`<div class="card"><h3>${T("res_steps")}</h3><ol class="steps">${c.steps[L()].map(s=>`<li>${esc(s)}</li>`).join("")}</ol></div>
      <div class="card"><h3>${T("res_laws")}</h3><ul class="lawlist">${c.laws[L()].map(s=>`<li>${esc(s)}</li>`).join("")}</ul><a class="small" href="https://adilet.zan.kz" target="_blank" rel="noopener">adilet.zan.kz ↗</a></div>
      ${c.contacts.length?`<div class="card"><h3>${T("res_contacts")}</h3><div class="grid">${c.contacts.map(n=>{const x=CONTACTS.find(k=>k.num===n);return `<a class="contact" href="tel:${n}"><b>${n}</b><span class="small">${x?x[L()]:""}</span></a>`;}).join("")}<a class="contact" href="https://eotinish.kz" target="_blank" rel="noopener"><b>↗</b><span class="small">eotinish.kz</span></a></div></div>`:""}`:""}
      <div class="card"><div class="row"><a class="btn primary" href="#assistant" id="toai">${ICONS.chat} ${T("ask_ai")}</a><button class="btn ghost" id="cp">${ICONS.copy} ${T("copy")}</button><button class="btn ghost" id="sv">${ICONS.note} ${T("save_case")}</button></div>
       <p class="disclaimer" style="margin-top:14px">${T("disclaimer")}</p></div>
     </div></div>`;
    if(innerWidth<900) out.firstElementChild.style.gridTemplateColumns="1fr";
    bindArts($("#resarts"));
    if(c){const ls=allLawyers().filter(l=>l.specs.includes(c.id)).slice(0,3);if(ls.length){const d=document.createElement("div");d.style.marginTop="30px";d.innerHTML=`<span class="label">${T("l_label")}</span><h2>${T("l_for_case")}</h2><div class="lawyers">${ls.map(lawCard).join("")}</div>`;out.appendChild(d);bindLawCards(d);}}
    $("#toai").onclick=()=>sessionStorage.setItem("zandybil_ai",text);
    const plain=()=>`${T("sit_t")}: ${text}\n\n${c?T("res_cat")+": "+c.t[L()]+"\n\n":""}${T("res_arts")}:\n${res.arts.map(a=>`- ${artW(a.n)}. ${a.t[L()]}: ${a.x[L()]}`).join("\n")}\n\n${c?T("res_laws")+":\n- "+c.laws[L()].join("\n- ")+"\n\n"+T("res_steps")+":\n"+c.steps[L()].map((s,i)=>`${i+1}. ${s}`).join("\n"):""}\n\n${T("disclaimer")}\n— QORǴAN`;
    $("#cp").onclick=()=>copy(plain());
    $("#sv").onclick=()=>download("QORǴAN-analysis.txt",plain());
    S.hist=[{q:text,t:Date.now()},...S.hist.filter(h=>h.q!==text)].slice(0,8); save(); drawHist();
    out.scrollIntoView({behavior:"smooth",block:"start"});
  }
  const pend=sessionStorage.getItem("zandybil_q"); if(pend){sessionStorage.removeItem("zandybil_q");q.value=pend;run();}
}

/* ================= ASSISTANT ================= */
function assistant(v){
  v.innerHTML=`<div class="card chat">
   <div class="row between chathead">
    <div class="botinfo">${mascot(48)}<div><b style="font-family:var(--hf)">${T("nav_ai")}</b><div class="small muted" id="aimode"></div></div></div>
    <div class="row" style="flex-wrap:nowrap"><button class="iconbtn" id="aiclr" title="${T("clear")}">${ICONS.trash}</button><button class="iconbtn" id="aiset" title="${T("ai_settings")}">${ICONS.gear}</button></div>
   </div>
   <div class="msgs" id="msgs"></div>
   <div class="row" id="quick" style="padding:6px 0"></div>
   <form class="composer" id="comp"><textarea id="aiq" placeholder="${T("ai_ph")}" rows="1"></textarea><button class="btn primary" type="submit" aria-label="send">${ICONS.send}</button></form>
  </div>`;
  const mode=()=>$("#aimode").textContent=S.key?("🟢 "+T("ai_mode_on")):("⚪ "+T("ai_mode_off"));
  mode();
  const box=$("#msgs");
  const bubble=(role,text)=>{const d=document.createElement("div");d.className="msg "+(role==="user"?"me":"bot");
    d.innerHTML=(role==="user"?"":`<div class="who">${mascot(18)} ${S.lang==="en"?"Aqyl":"Ақыл"}</div>`)+`<div class="tx"></div>`;$(".tx",d).textContent=text;box.appendChild(d);box.scrollTop=box.scrollHeight;return d;};
  const draw=()=>{box.innerHTML="";bubble("assistant",T("ai_hello"));S.chat.forEach(m=>bubble(m.role,m.content));};
  draw();
  $("#quick").innerHTML=T("ai_quick").map(q=>`<button class="chip" type="button">${esc(q)}</button>`).join("");
  $$("#quick .chip").forEach(b=>b.onclick=()=>send(b.textContent));
  $("#aiclr").onclick=()=>{S.chat=[];save();draw();};
  $("#aiset").onclick=()=>settingsModal(mode);
  const ta=$("#aiq");
  ta.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("#comp").requestSubmit();}});
  ta.addEventListener("input",()=>{ta.style.height="auto";ta.style.height=Math.min(ta.scrollHeight,160)+"px";});
  $("#comp").onsubmit=e=>{e.preventDefault();const q=ta.value.trim();if(q){ta.value="";ta.style.height="";send(q);}};
  let busy=false;
  async function send(q){
    if(busy)return; busy=true;
    S.chat.push({role:"user",content:q}); bubble("user",q);
    const typing=bubble("assistant","…"); typing.classList.add("typing");
    let ans;
    if(S.key){try{ans=await Engine.onlineReply(S.chat,L(),S.key,S.model);}catch(err){ans=T("ai_err")+"\n\n"+Engine.offlineReply(q,L());}}
    else{await new Promise(r=>setTimeout(r,450)); ans=Engine.offlineReply(q,L());}
    typing.remove(); bubble("assistant",ans);
    S.chat.push({role:"assistant",content:ans}); S.chat=S.chat.slice(-40); save(); busy=false;
  }
  const pend=sessionStorage.getItem("zandybil_ai"); if(pend){sessionStorage.removeItem("zandybil_ai");send(pend);}
}
function settingsModal(cb){
  openModal(`<h2>${T("ai_settings")}</h2>
   <label class="small"><b>${T("ai_key")}</b></label><input type="password" id="k" value="${esc(S.key)}" placeholder="sk-ant-..." style="margin:6px 0">
   <p class="small muted">${T("ai_key_d")}</p>
   <label class="small"><b>${T("ai_model")}</b></label>
   <select id="m" style="margin:6px 0 14px">${["claude-sonnet-5-5","claude-haiku-5-5","claude-opus-5-5"].map(m=>`<option ${m===S.model?"selected":""}>${m}</option>`).join("")}</select>
   <div class="row"><button class="btn primary" id="ok">${T("save")}</button><button class="btn ghost" id="cx">${T("close")}</button></div>`);
  $("#ok").onclick=()=>{S.key=$("#k").value.trim();S.model=$("#m").value;save();closeModal();cb&&cb();toast(T("saved"));};
  $("#cx").onclick=closeModal;
}

/* ================= CHECK ================= */
function check(v){
  v.innerHTML=`<div class="card"><h2>🛡️ ${T("chk_t")}</h2><p class="muted">${T("chk_p")}</p>
   <div class="tabs" id="ctabs"><button data-t="link" class="on">${ICONS.link}${T("tab_link")}</button><button data-t="cam">${ICONS.camera}${T("tab_cam")}</button><button data-t="img">${ICONS.image}${T("tab_img")}</button></div>
   <div id="cpane" style="margin-top:16px"></div></div>
   <div id="cres" style="margin-top:18px"></div>
   <div class="card" style="margin-top:18px"><div class="row between"><h3>${T("chk_hist")}</h3><button class="btn sm line" id="chclr">${T("clear")}</button></div><div id="chist"></div></div>`;
  const pane=$("#cpane");
  const drawHist=()=>{$("#chist").innerHTML=S.chk.length?S.chk.map((x,i)=>`<div class="row between" style="padding:8px 0;border-bottom:1px solid var(--line)"><span style="flex:1;min-width:0;word-break:break-all" class="small">${x.l==="bad"?"🔴":x.l==="warn"?"🟠":"🟢"} ${esc(x.raw.slice(0,90))}</span><button class="btn sm ghost" data-c="${i}">↻</button></div>`).join(""):`<div class="empty small">—</div>`;
    $$("[data-c]").forEach(b=>b.onclick=()=>show(S.chk[+b.dataset.c].raw));};
  $("#chclr").onclick=()=>{S.chk=[];save();drawHist();};
  drawHist();
  const tab=t=>{stopCam();$$("#ctabs button").forEach(b=>b.classList.toggle("on",b.dataset.t===t));
    if(t==="link"){pane.innerHTML=`<form class="row" id="lf" style="flex-wrap:nowrap"><input type="url" id="lu" placeholder="${T("chk_ph")}" inputmode="url" autocomplete="off"><button class="btn primary">${T("check")}</button></form>
      <div class="row small muted" style="margin-top:10px">${["kaspi-bonus.xyz/login","https://kaspi.kz","http://egov-kz.top/oplata","bit.ly/3xYz","https://xn--kspi-5qa.kz"].map(x=>`<button class="chip" type="button" data-s="${x}">${x}</button>`).join("")}</div>`;
      $("#lf").onsubmit=e=>{e.preventDefault();show($("#lu").value);};
      $$("[data-s]",pane).forEach(b=>b.onclick=()=>{$("#lu").value=b.dataset.s;show(b.dataset.s);});}
    if(t==="cam"){pane.innerHTML=`<div class="scanframe"><video id="vid" class="video" playsinline muted></video></div><p class="small muted" style="text-align:center">${T("cam_hint")}</p>
      <div class="row" style="justify-content:center"><button class="btn primary" id="cs">${ICONS.camera} ${T("cam_start")}</button><button class="btn ghost" id="cx">${T("cam_stop")}</button></div><div id="cmsg" class="small muted" style="text-align:center;margin-top:8px"></div>`;
      $("#cs").onclick=startCam;$("#cx").onclick=stopCam;}
    if(t==="img"){pane.innerHTML=`<label class="drop" id="drop"><input type="file" accept="image/*" id="fi" hidden><div style="font-size:2rem">${ICONS.image}</div>${T("img_drop")}</label><div id="imsg" class="small muted" style="margin-top:8px"></div>`;
      $("#fi").onchange=e=>e.target.files[0]&&scanFile(e.target.files[0]);
      const d=$("#drop");d.ondragover=e=>{e.preventDefault();};d.ondrop=e=>{e.preventDefault();e.dataTransfer.files[0]&&scanFile(e.dataTransfer.files[0]);};}
  };
  $$("#ctabs button").forEach(b=>b.onclick=()=>tab(b.dataset.t));
  tab("link");

  const native=()=>window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform()&&window.Capacitor.Plugins&&window.Capacitor.Plugins.BarcodeScanner;
  async function startCam(){
    const msg=$("#cmsg");
    if(native()){try{const BS=window.Capacitor.Plugins.BarcodeScanner;await BS.requestPermissions();const r=await BS.scan();const val=r&&r.barcodes&&r.barcodes[0]&&(r.barcodes[0].rawValue||r.barcodes[0].displayValue);if(val)show(val,true);}catch(e){msg.textContent=String(e.message||e);}return;}
    if(!("BarcodeDetector" in window)){msg.textContent=T("qr_unsupported");return;}
    try{
      const det=new BarcodeDetector({formats:["qr_code"]});
      const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});
      const vid=$("#vid"); vid.srcObject=st; await vid.play();
      let alive=true; stopCam=()=>{alive=false;st.getTracks().forEach(t=>t.stop());stopCam=()=>{};};
      const loop=async()=>{if(!alive)return;try{const c=await det.detect(vid);if(c.length){const val=c[0].rawValue;stopCam();show(val,true);return;}}catch(e){}requestAnimationFrame(loop);};
      loop();
    }catch(e){msg.textContent=(e&&e.name==="NotAllowedError")?"Камераға рұқсат берілмеді / Нет доступа к камере":String(e.message||e);}
  }
  async function scanFile(f){
    const m=$("#imsg");
    if(!("BarcodeDetector" in window)){m.textContent=T("qr_unsupported");return;}
    try{const bmp=await createImageBitmap(f);const c=await new BarcodeDetector({formats:["qr_code"]}).detect(bmp);
      if(c.length)show(c[0].rawValue,true);else m.textContent=T("qr_none");}catch(e){m.textContent=T("qr_none");}
  }
  function show(raw,fromQR){
    raw=String(raw||"").trim(); if(!raw)return;
    const r=Engine.checkLink(raw,L());
    const col=r.level==="bad"?"var(--bad)":r.level==="warn"?"var(--warn)":"var(--ok)";
    const isUrl=r.kind==="url";
    const full=isUrl?(/^[a-z]+:\/\//i.test(raw)?raw:"http://"+raw):raw;
    $("#cres").innerHTML=`<div class="grid" style="grid-template-columns:minmax(0,260px) minmax(0,1fr)" id="cgrid">
     <div class="card" style="text-align:center"><div class="gauge" style="background:conic-gradient(${col} ${r.score*3.6}deg,var(--soft) 0)"><div class="in"><div><b style="color:${col}">${r.score}</b><span class="small muted">/100</span></div></div></div>
      <p class="small muted" style="margin-top:10px">${T("risk")}</p></div>
     <div class="card">
      <div class="verdict ${r.level}">${r.level==="bad"?"⛔":r.level==="warn"?"⚠️":"✅"} ${T("v_"+r.level)}</div>
      ${fromQR?`<p class="small muted" style="margin:12px 0 4px">${T("qr_content")}:</p>`:`<p></p>`}
      <div class="cite">${esc(raw)}</div>
      ${r.flags.length?`<h3 style="margin-top:20px">${T("flags")}</h3><ul class="flags">${r.flags.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>`:""}
      ${r.good.length?`<h3 style="margin-top:16px">${T("good")}</h3><ul class="flags">${r.good.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>`:""}
      <h3 style="margin-top:16px">${T("advice")}</h3><ul class="flags">${T("adv_list").map(f=>`<li>${esc(f)}</li>`).join("")}</ul>
      ${isUrl?`<div class="row" style="margin-top:12px"><span class="small muted">${T("ext_check")}</span>
        <a class="btn sm ghost" target="_blank" rel="noopener" href="https://www.virustotal.com/gui/search/${encodeURIComponent(encodeURIComponent(full))}">VirusTotal ↗</a>
        <a class="btn sm ghost" target="_blank" rel="noopener" href="https://transparencyreport.google.com/safe-browsing/search?url=${encodeURIComponent(full)}">Google Safe Browsing ↗</a>
        <button class="btn sm line" id="cpl">${ICONS.copy} ${T("copy")}</button></div>`:""}
      <p class="disclaimer" style="margin-top:14px">${T("law_link")}</p>
     </div></div>`;
    if(innerWidth<700)$("#cgrid").style.gridTemplateColumns="1fr";
    const cp=$("#cpl"); if(cp)cp.onclick=()=>copy(raw);
    S.chk=[{raw,l:r.level},...S.chk.filter(x=>x.raw!==raw)].slice(0,10); save(); drawHist();
    $("#cres").scrollIntoView({behavior:"smooth",block:"start"});
  }
}

/* ================= GAME ================= */
const G={timer:0};
const level=()=>Math.floor(S.xp/100)+1;
const BADGES=[["first","check","b_first",()=>S.games>=1],["streak5","bulb","b_streak5",()=>S.best>=5],["perfect","star","b_perfect",()=>S.badges.includes("perfect")],["xp500","trophy","b_xp500",()=>S.xp>=500],["games10","users","b_games10",()=>S.games>=10],["scholar","scales","b_scholar",()=>S.xp>=1000]];
function game(v){
  const lv=level(), pr=S.xp%100;
  v.innerHTML=`<div class="gstats"><div><b>${lv}</b><span>${T("lvl")}</span></div><div><b>${S.xp}</b><span>${T("xp")}</span></div><div><b>${S.best}</b><span>${T("best")}</span></div><div><b>${S.games}</b><span>${T("played")}</span></div></div>
    <div class="xpbar" style="margin-top:18px"><i style="width:${pr}%"></i></div><div class="small muted" style="margin-top:6px">${pr}/100 → ${T("lvl")} ${lv+1}</div>
   <div id="garea" style="margin-top:34px"><div class="modes">
    ${[["quiz","scales","m_quiz"],["art","book","m_art"],["tf","bulb","m_tf"],["flash","note","m_flash"]].map(([m,e,k])=>`<div class="mode" data-m="${m}" tabindex="0"><div class="e">${ICONS[e]}</div><h3>${T(k)}</h3><p class="small muted" style="margin:0">${T(k+"_d")}</p></div>`).join("")}
   </div>
   <div style="margin-top:40px"><span class="label">${T("badges")}</span><div class="badges">${BADGES.map(([id,e,k,f])=>`<div class="badgei ${f()?"got":""}"><div class="bx">${ICONS[e]}</div>${T(k)}</div>`).join("")}</div></div></div>`;
  $$("[data-m]",v).forEach(c=>c.onclick=()=>startGame(c.dataset.m));
}
function buildQs(mode){
  if(mode==="quiz") return shuffle(QUIZ).slice(0,10).map(q=>{const idx=shuffle([0,1,2,3]);return {q:q.q[L()],o:idx.map(i=>q.o[L()][i]),a:idx.indexOf(q.a),e:q.e[L()]};});
  if(mode==="tf") return shuffle(TRUEFALSE).slice(0,10).map(q=>({q:q.s[L()],o:[T("t_true"),T("t_false")],a:q.a?0:1,e:`${artW(q.ref)}: ${ARTICLES.find(a=>a.n===q.ref).x[L()].slice(0,220)}…`,tf:true}));
  if(mode==="art"){const pool=shuffle(ARTICLES).slice(0,10);
    return pool.map(a=>{const others=shuffle(ARTICLES.filter(x=>x.n!==a.n)).slice(0,3);const opts=shuffle([a,...others]);
      let snip=a.x[L()].replace(/\d+-?\s?(бап|баб)\w*/gi,"…").replace(/ст\.\s?\d+/gi,"…");if(snip.length>230)snip=snip.slice(0,230)+"…";
      return {q:"«"+snip+"»",o:opts.map(o=>`${artW(o.n)} – ${o.t[L()]}`),a:opts.indexOf(a),e:`${artW(a.n)} – ${a.t[L()]}`};});}
}
function startGame(mode){
  clearInterval(G.timer);
  if(mode==="flash") return flash();
  Object.assign(G,{mode,qs:buildQs(mode),i:0,score:0,streak:0,maxs:0,xp:0});
  drawQ();
}
function drawQ(){
  clearInterval(G.timer);
  const a=$("#garea"); const q=G.qs[G.i]; const tf=G.mode==="tf";
  a.innerHTML=`<div class="card" style="max-width:760px;margin:0 auto">
   <div class="row between"><span class="tag">${G.i+1} / ${G.qs.length} ${T("q_of")}</span><span class="tag gold">🔥 ${G.streak} · +${G.xp} XP</span></div>
   ${tf?`<div class="timer"><i id="tm" style="width:100%"></i></div>`:""}
   <h3 style="margin-top:14px;font-size:1.15rem">${esc(q.q)}</h3>
   <div id="opts">${q.o.map((o,i)=>`<button class="qopt" data-i="${i}">${tf?(i===0?"✅ ":"❌ "):String.fromCharCode(65+i)+". "}${esc(o)}</button>`).join("")}</div>
   <div id="fb"></div>
   <div class="row between" style="margin-top:12px"><button class="btn line sm" id="gq">← ${T("back")}</button><button class="btn primary" id="gn" hidden>${G.i+1<G.qs.length?T("next")+" →":T("finish")}</button></div></div>`;
  $$(".qopt",a).forEach(b=>b.onclick=()=>answer(+b.dataset.i));
  $("#gq").onclick=()=>{clearInterval(G.timer);route();};
  $("#gn").onclick=()=>{G.i++; if(G.i<G.qs.length)drawQ(); else finish();};
  if(tf){let left=15;const tm=$("#tm");G.timer=setInterval(()=>{left--;tm.style.width=(left/15*100)+"%";if(left<=0){clearInterval(G.timer);answer(-1);}},1000);}
}
function answer(i){
  clearInterval(G.timer);
  const q=G.qs[G.i]; const ok=i===q.a;
  $$(".qopt").forEach((b,j)=>{b.disabled=true;if(j===q.a)b.classList.add("ok");else if(j===i)b.classList.add("bad");});
  let gain=0;
  if(ok){G.score++;G.streak++;G.maxs=Math.max(G.maxs,G.streak);gain=10+Math.min(G.streak-1,5)*2;G.xp+=gain;} else G.streak=0;
  $("#fb").innerHTML=`<div class="verdict ${ok?"ok":"bad"}" style="margin-top:10px">${ok?"✅ "+T("correct")+gain+" XP":(i<0?"⏱️ "+T("timeout"):"❌ "+T("wrong"))}</div><p class="small" style="margin-top:8px">${esc(q.e)}</p>`;
  $("#gn").hidden=false;
}
function finish(){
  const pct=Math.round(G.score/G.qs.length*100);
  S.xp+=G.xp; S.games++; S.best=Math.max(S.best,G.maxs); if(pct===100&&!S.badges.includes("perfect"))S.badges.push("perfect"); save();
  $("#garea").innerHTML=`<div class="card" style="max-width:560px;margin:0 auto;text-align:center">${mascot(90)}
   <h2>${T("result")}</h2><div class="big">${G.score}/${G.qs.length}</div><p class="muted">${pct}% · +${G.xp} XP · 🔥 ${G.maxs}</p>
   <div class="row" style="justify-content:center;margin-top:12px"><button class="btn primary" id="ag">${T("again")}</button><button class="btn ghost" id="bk">${T("back")}</button></div></div>`;
  $("#ag").onclick=()=>startGame(G.mode); $("#bk").onclick=()=>route();
  if(pct>=70) confetti();
}
function flash(){
  let deck=shuffle(ARTICLES), i=0;
  const a=$("#garea");
  const draw=()=>{const x=deck[i%deck.length], sec=SECTIONS.find(s=>s.id===x.s);
    a.innerHTML=`<div class="card" style="max-width:640px;margin:0 auto"><div class="row between"><span class="tag">${i+1} / ${deck.length}</span><button class="btn line sm" id="fq">← ${T("back")}</button></div>
     <div class="flash" id="fc" style="margin-top:14px"><div class="inner"><div class="face front"><div class="big">${x.n}</div><div>${tr("бап","статья")}</div><div class="small" style="opacity:.85;margin-top:10px">${T("fl_section")} ${sec.roman}: ${esc(sec[L()])}</div><div class="small" style="opacity:.7;margin-top:16px">${T("fl_tap")}</div></div>
     <div class="face back"><b style="font-size:1.05rem">${esc(x.t[L()])}</b><p style="margin-top:8px">${esc(x.x[L()])}</p></div></div></div>
     <div class="row" style="justify-content:center;margin-top:14px"><button class="btn ghost" id="fr">${T("fl_rep")}</button><button class="btn primary" id="fk">${T("fl_know")}</button></div></div>`;
    $("#fc").onclick=()=>$("#fc").classList.toggle("flip");
    $("#fk").onclick=()=>{S.xp+=2;save();i++;draw();};
    $("#fr").onclick=()=>{deck.splice(Math.min(i+4,deck.length),0,x);i++;draw();};
    $("#fq").onclick=()=>route();};
  draw();
}
function confetti(){const c=document.createElement("canvas");c.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:99";c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);const x=c.getContext("2d");
  const P=Array.from({length:120},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.5,vy:2+Math.random()*3,vx:-1+Math.random()*2,s:4+Math.random()*6,r:Math.random()*6,c:["#00AFCA","#FEC50C","#0077B6","#16A34A"][Math.floor(Math.random()*4)]}));
  let f=0;(function tick(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.r+=.1;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore();});if(++f<160)requestAnimationFrame(tick);else c.remove();})();}

/* ================= LAWS ================= */
function laws(v){
  let sec=0, qtxt="";
  v.innerHTML=`<div class="card"><h2>📜 ${T("laws_t")}</h2><p class="muted">${T("laws_p")}</p><input type="search" id="lq" placeholder="${T("search_ph")}"></div>
   <div class="lawlayout" style="margin-top:18px"><div class="card seclist" id="secs" style="padding:10px"></div><div><div id="cnt" class="small muted" style="margin-bottom:8px"></div><div class="grid" id="alist"></div></div></div>`;
  const secs=$("#secs");
  secs.innerHTML=`<button data-s="0" class="on">${T("all")}</button><button data-s="-1">${T("bookmarks")}</button>`+SECTIONS.map(s=>`<button data-s="${s.id}"><b>${s.roman}</b>${esc(s[L()])}</button>`).join("");
  $$("button",secs).forEach(b=>b.onclick=()=>{sec=+b.dataset.s;$$("button",secs).forEach(x=>x.classList.toggle("on",x===b));draw();});
  $("#lq").oninput=e=>{qtxt=e.target.value.trim();draw();};
  bindArts($("#alist"));
  function draw(){
    let list=ARTICLES;
    if(sec>0) list=list.filter(a=>a.s===sec);
    if(sec===-1) list=list.filter(a=>S.bm.includes(a.n));
    const q=qtxt.toLowerCase();
    if(q){ if(/^\d{1,2}$/.test(q)) list=list.filter(a=>a.n===+q);
      else{const ws=q.split(/\s+/).filter(Boolean); list=list.filter(a=>{const h=(a.t.kk+" "+a.t.ru+" "+a.x.kk+" "+a.x.ru+" "+a.k).toLowerCase();return ws.every(w=>h.includes(w));});}}
    $("#cnt").textContent=`${list.length} / ${ARTICLES.length}`;
    let html="";
    if(sec===0&&!q) html+=`<div class="art"><div class="hd"><div class="num" style="background:var(--gold);color:#fff">✦</div><div><h3>${T("preamble")}</h3></div></div><div class="body">${esc(PREAMBLE[L()])}</div></div>`;
    let last=0;
    list.forEach(a=>{ if(!q&&a.s!==last){const s=SECTIONS.find(x=>x.id===a.s);html+=`<h3 style="margin:14px 0 0;color:var(--sky-d)">${S.lang==="en"?"Section "+s.roman:s.roman+" "+tr("бөлім","раздел")}. ${esc(s[L()])}</h3>`;last=a.s;}
      html+=artCard(a,{hl:q});});
    $("#alist").innerHTML=html||`<div class="card empty">${T("nores")}</div>`;
  }
  draw();
  const m=location.hash.match(/n=(\d+)/); if(m){$("#lq").value=m[1];qtxt=m[1];draw();}
}

/* ================= STUDENT ================= */
function student(v){
  v.innerHTML=`<div class="card"><h2>🎓 ${T("stu_t")}</h2><p class="muted">${T("stu_p")}</p>
   <div class="tabs" id="stabs">${[["gl","book"],["irac","scales"],["bm","star"],["cite","copy"],["exam","note"]].map(([k,e],i)=>`<button data-t="${k}" class="${i?"":"on"}">${ICONS[e]}${T("tab_"+k)}</button>`).join("")}</div></div>
   <div id="spane" style="margin-top:18px"></div>`;
  const p=$("#spane");
  const tabs={
   gl(){p.innerHTML=`<input type="search" id="gq" placeholder="🔍" style="margin-bottom:14px"><div class="gl" id="gll"></div>`;
     const d=()=>{const q=$("#gq").value.toLowerCase();$("#gll").innerHTML=GLOSSARY.filter(g=>(g.kk+g.ru+g.en+g.d.kk+g.d.ru).toLowerCase().includes(q)).map(g=>`<div class="card"><b>${esc(g[L()])}</b> <span class="en">· ${esc(S.lang==="kk"?g.ru:g.kk)} · ${esc(g.en)}</span><p class="small" style="margin:6px 0 0">${esc(g.d[L()])}</p></div>`).join("")||`<div class="empty">${T("nores")}</div>`;};
     $("#gq").oninput=d; d();},
   irac(){const I=S.irac;
     p.innerHTML=`<div class="card irac"><label>📄 ${T("irac_fact")}</label><textarea data-f="fact">${esc(I.fact||"")}</textarea>
      <label>❓ ${T("irac_i")} <span>– ${T("irac_i_d")}</span></label><textarea data-f="i" style="min-height:80px">${esc(I.i||"")}</textarea>
      <label>📜 ${T("irac_r")} <span>– ${T("irac_r_d")}</span></label><textarea data-f="r">${esc(I.r||"")}</textarea>
      <button class="btn ghost sm" id="af">✨ ${T("irac_fill")}</button>
      <label>🔍 ${T("irac_a")} <span>– ${T("irac_a_d")}</span></label><textarea data-f="a">${esc(I.a||"")}</textarea>
      <label>✅ ${T("irac_c")} <span>– ${T("irac_c_d")}</span></label><textarea data-f="c" style="min-height:80px">${esc(I.c||"")}</textarea>
      <div class="row" style="margin-top:14px"><button class="btn primary" id="ex">⬇️ ${T("irac_export")}</button><button class="btn line" id="clr">${T("clear")}</button></div></div>`;
     $$("[data-f]",p).forEach(t=>t.oninput=()=>{S.irac[t.dataset.f]=t.value;save();});
     $("#af").onclick=()=>{const src=(S.irac.fact||"")+" "+(S.irac.i||"");const r=Engine.analyze(src);
       const txt=r.arts.map(a=>`• ${citeText(a.n)}\n  ${a.x[L()]}`).join("\n")+(r.cats[0]?`\n• ${r.cats[0].laws[L()].join("\n• ")}`:"");
       const ta=$('[data-f="r"]');ta.value=(ta.value?ta.value+"\n":"")+(txt||T("res_none"));S.irac.r=ta.value;save();};
     $("#ex").onclick=()=>{const I=S.irac;download("IRAC-case.txt",`IRAC – QORǴAN\n\n${T("irac_fact")}:\n${I.fact||""}\n\n${T("irac_i")}:\n${I.i||""}\n\n${T("irac_r")}:\n${I.r||""}\n\n${T("irac_a")}:\n${I.a||""}\n\n${T("irac_c")}:\n${I.c||""}\n`);};
     $("#clr").onclick=()=>{S.irac={};save();tabs.irac();};},
   bm(){const list=ARTICLES.filter(a=>S.bm.includes(a.n)||S.notes[a.n]);
     p.innerHTML=list.length?`<div class="row" style="margin-bottom:12px"><button class="btn ghost sm" id="exb">⬇️ ${T("irac_export")}</button></div><div class="grid" id="bml">${list.map(a=>artCard(a)).join("")}</div>`:`<div class="card empty">★ ${T("nores")}<br><br><a class="btn primary" href="#laws">${T("nav_laws")}</a></div>`;
     if(list.length){bindArts($("#bml"));$("#exb").onclick=()=>download("QORǴAN-notes.txt",list.map(a=>`${artW(a.n)}. ${a.t[L()]}\n${a.x[L()]}\n${S.notes[a.n]?"📝 "+S.notes[a.n]+"\n":""}`).join("\n"));}},
   cite(){p.innerHTML=`<div class="card"><div class="grid g3"><div><label class="small"><b>${T("cite_art")}</b></label><select id="ca">${ARTICLES.map(a=>`<option value="${a.n}">${a.n} – ${esc(a.t[L()])}</option>`).join("")}</select></div>
      <div><label class="small"><b>${T("cite_pt")}</b></label><input type="text" id="cp" inputmode="numeric"></div>
      <div><label class="small"><b>${T("cite_style")}</b></label><select id="cs"><option value="s">${tr("Қысқа","Краткий")}</option><option value="g">${S.lang==="en"?"GOST":"ГОСТ"} (${tr("әдебиеттер тізімі","список литературы")})</option><option value="f">${tr("Сілтеме (сноска)","Сноска")}</option></select></div></div>
      <div class="cite" id="co" style="margin-top:14px"></div><button class="btn primary" id="cc" style="margin-top:12px">${ICONS.copy} ${T("copy")}</button></div>`;
     const d=()=>{const n=$("#ca").value,pt=$("#cp").value.trim(),st=$("#cs").value;const dt=new Date().toLocaleDateString("ru-RU");let t;
       if(st==="s")t=citeText(n,pt);
       else if(st==="g"&&S.lang==="en")t=`Constitution of the Republic of Kazakhstan : adopted by national referendum ; in force since 01.07.2026 // Official website of the President of the Republic of Kazakhstan. – URL: ${CONST_SOURCE} (accessed: ${dt}).`;
       else if(st==="f"&&S.lang==="en")t=`Constitution of the RK, Art. ${n}${pt?`, para. ${pt}`:""} // ${CONST_SOURCE}`;
       else if(st==="g")t=S.lang==="kk"?`Қазақстан Республикасының Конституциясы : республикалық референдумда қабылданған ; 2026 ж. 1 шілдеден күшіне енген // Қазақстан Республикасы Президентінің ресми сайты. – URL: ${CONST_SOURCE} (қаралған күні: ${dt}).`
          :`Конституция Республики Казахстан : принята на республиканском референдуме ; вступила в силу 01.07.2026 // Официальный сайт Президента Республики Казахстан. – URL: ${CONST_SOURCE} (дата обращения: ${dt}).`;
       else t=S.lang==="kk"?`ҚР Конституциясы, ${n}-б.${pt?` ${pt}-т.`:""} // ${CONST_SOURCE}`:`Конституция РК, ст. ${n}${pt?`, п. ${pt}`:""} // ${CONST_SOURCE}`;
       $("#co").textContent=t;};
     ["ca","cp","cs"].forEach(id=>$("#"+id).oninput=d);$("#cs").onchange=d;$("#ca").onchange=d;d();$("#cc").onclick=()=>copy($("#co").textContent);},
   exam(){let x;const nx=()=>{x=ARTICLES[Math.floor(Math.random()*ARTICLES.length)];const s=SECTIONS.find(z=>z.id===x.s);
       p.innerHTML=`<div class="card" style="max-width:680px;margin:0 auto;text-align:center"><p class="muted">${T("exam_p")}</p><div class="big" style="color:var(--sky-d)">${x.n}</div><div>${tr("бап","статья")}</div><span class="tag" style="margin-top:8px">${s.roman} · ${esc(s[L()])}</span>
        <div id="ans" hidden style="text-align:left;margin-top:16px"><h3>${esc(x.t[L()])}</h3><p>${esc(x.x[L()])}</p></div>
        <div class="row" style="justify-content:center;margin-top:14px"><button class="btn ghost" id="sh">${T("exam_show")}</button><button class="btn primary" id="nx">${T("exam_next")} →</button></div></div>`;
       $("#sh").onclick=()=>$("#ans").hidden=false;$("#nx").onclick=nx;};nx();}
  };
  $$("#stabs button").forEach(b=>b.onclick=()=>{$$("#stabs button").forEach(x=>x.classList.toggle("on",x===b));tabs[b.dataset.t]();});
  tabs.gl();
}

/* ================= ABOUT ================= */
function about(v){
  const kk=S.lang==="kk";
  v.innerHTML=`<div class="grid g2"><div class="card"><div class="botinfo">${mascot(72)}<div><h2 style="margin:0">QORǴAN</h2><span class="muted">${T("about_t")}</span></div></div>
    <p style="margin-top:14px">${T("about_p")}</p>
    <h3>${T("about_f")}</h3><ul>${["f_sit","f_ai","f_check","f_game","f_laws","f_student"].map(k=>`<li><b>${T(k)}</b> – ${T(k+"_d")}</li>`).join("")}</ul>
    <p class="small muted">${T("about_tech")}</p></div>
   <div class="grid" style="align-content:start">
    <div class="card"><h3>ORTAQ 2026</h3><ul class="small"><li>${tr("Жүлде қоры","Призовой фонд")}: 3 000 000 ₸</li><li>${tr("Материалдар дедлайны","Дедлайн материалов")}: 04.12.2026, 18:00 (${tr("Алматы уақыты","время Алматы")})</li><li>${tr("Финал","Финал")}: 10–11.12.2026, DALA EDGE, ${tr("Қаскелең қ.","г. Каскелен")}</li><li>${tr("Бағыттар","Направления")}: ${tr("құқықтық сауаттылық, цифрлық қауіпсіздік","правовая грамотность, цифровая безопасность")}</li></ul></div>
    <div class="card"><h3>${T("src")}</h3><ul class="small"><li><a href="${CONST_SOURCE}" target="_blank" rel="noopener">${tr("ҚР Конституциясы – akorda.kz","Конституция РК – akorda.kz")}</a></li><li><a href="https://adilet.zan.kz" target="_blank" rel="noopener">adilet.zan.kz</a></li></ul><p class="disclaimer">${T("disclaimer")}</p></div>
    <div class="card"><h3>${T("settings")}</h3><p class="small muted" style="margin:0 0 8px">${tr("Дизайн нұсқасы","Вариант дизайна")}</p><div class="skinpick" id="skins">${[["classic","Классика",["#FBF8F3","#23443F","#B08D57"]],["noir","Premium",["#0F0F10","#1A1A1C","#C9A45C"]],["state","Gov",["#FFFFFF","#0B3A6B","#00A3C4"]]].map(([k,n,c])=>`<button data-skin="${k}" class="${(S.skin||"classic")===k?"on":""}"><i>${c.map(x=>`<b style="background:${x}"></b>`).join("")}</i>${n}</button>`).join("")}</div><hr class="sep"><div class="row"><button class="btn ghost" id="as">${ICONS.gear} ${T("ai_settings")}</button><button class="btn line" id="rs">${ICONS.trash} ${T("reset")}</button></div></div>
   </div></div>`;
  $("#as").onclick=()=>settingsModal();
  $$("#skins button").forEach(b=>b.onclick=()=>{S.skin=b.dataset.skin;save();applyTheme();route();});
  $("#rs").onclick=()=>{if(confirm(T("reset_q"))){const keep={lang:S.lang,theme:S.theme};S={...DEF,...keep};save();route();}};
}

/* ---------- modal / menu ---------- */
function openModal(h,wide){$("#modalbox").className="box"+(wide?" wide":"");$("#modalbox").innerHTML=h;$("#modal").classList.add("show");}
function closeModal(){$("#modal").classList.remove("show");}
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal();});
$("#menubtn").onclick=()=>{openModal(`<h2>${T("menu")}</h2><div class="langs big" style="margin-bottom:14px">${["kk","ru","en"].map(l=>`<button data-ml="${l}" class="${S.lang===l?"on":""}">${{kk:"Қазақша",ru:"Русский",en:"English"}[l]}</button>`).join("")}</div><div class="mlist">${ROUTES.map(r=>`<a href="#${r.id}">${ICONS[r.ic]}<span>${T(r.n)}</span></a>`).join("")}</div><button class="btn line" style="margin-top:18px" id="mc">${T("close")}</button>`);
  $$("#modalbox a").forEach(a=>a.addEventListener("click",closeModal));$$("[data-ml]").forEach(b=>b.onclick=()=>{S.lang=b.dataset.ml;save();route();});$("#mc").onclick=closeModal;};
$$("#langs button").forEach(b=>b.onclick=()=>{S.lang=b.dataset.l;save();route();});
$("#themebtn").onclick=()=>{S.theme=S.theme==="dark"?"light":"dark";save();applyTheme();route();};
function applyTheme(){document.documentElement.dataset.theme=S.theme;document.documentElement.dataset.skin=S.skin||"classic";const m=document.querySelector('meta[name=theme-color]');if(m)m.content=S.theme==="dark"?"#07121D":"#00AFCA";}
applyTheme();
window.addEventListener("hashchange",route);
route();
if("serviceWorker" in navigator && location.protocol.startsWith("http") && !(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())){navigator.serviceWorker.register("sw.js").catch(()=>{});}
})();
