/* QORǴAN – иконкалар мен суреттер (барлығы SVG, интернетсіз жұмыс істейді) */
(function(){
const ic=p=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
window.ICONS={
 home:ic('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
 compass:ic('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'),
 chat:ic('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>'),
 shield:ic('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
 game:ic('<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r=".6" fill="currentColor"/><circle cx="18" cy="13.5" r=".6" fill="currentColor"/>'),
 book:ic('<path d="M3 5c3-1.5 6-1.5 9 0 3-1.5 6-1.5 9 0v14c-3-1.5-6-1.5-9 0-3-1.5-6-1.5-9 0z"/><path d="M12 5v14"/>'),
 cap:ic('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/><path d="M22 9v5"/>'),
 info:ic('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
 scales:ic('<path d="M12 3v18M7 21h10M4 7h16M6 7l-3 7a3 3 0 0 0 6 0L6 7zM18 7l-3 7a3 3 0 0 0 6 0l-3-7z"/>'),
 lock:ic('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 15v2"/>'),
 key:ic('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>'),
 bulb:ic('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>'),
 trophy:ic('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4c0 3 2 4 4 4M16 6h4c0 3-2 4-4 4M12 13v4M8 21h8M9 17h6"/>'),
 phone:ic('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>'),
 link:ic('<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>'),
 arrow:ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),
 star:ic('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
 note:ic('<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 12h8M8 16h6"/>'),
 copy:ic('<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M16 8V4H4v12h4"/>'),
 out:ic('<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v6H4V6h6"/>'),
 sun:ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
 moon:ic('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
 gear:ic('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
 trash:ic('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
 camera:ic('<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="4"/>'),
 image:ic('<rect x="3" y="4" width="18" height="16" rx="1.5"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'),
 send:ic('<path d="M4 12l16-8-6 16-2-6z"/>'),
 history:ic('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>'),
 folder:ic('<path d="M3 6h7l2 2h9v11H3z"/>'),
 check:ic('<path d="M5 12l5 5 9-10"/>'),
 users:ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c3 0 5 2 5.5 5"/>')
};

/* Батыру сахнасы: үстел, төрешінің балғасы, ашық кітап */
window.HERO_SVG=`<svg class="scene" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
 <linearGradient id="hbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2420"/><stop offset=".55" stop-color="#191512"/><stop offset="1" stop-color="#0c0a09"/></linearGradient>
 <radialGradient id="hlamp" cx=".78" cy=".28" r=".55"><stop offset="0" stop-color="#e9c48a" stop-opacity=".42"/><stop offset=".5" stop-color="#b07a3a" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 <linearGradient id="hdesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a24"/><stop offset=".25" stop-color="#3d2617"/><stop offset="1" stop-color="#160d07"/></linearGradient>
 <linearGradient id="hpage" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfc3a8"/><stop offset=".85" stop-color="#f3ead6"/><stop offset="1" stop-color="#d9ccb0"/></linearGradient>
 <linearGradient id="hpage2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9ccb0"/><stop offset=".15" stop-color="#f6eedc"/><stop offset="1" stop-color="#cbbd9f"/></linearGradient>
 <linearGradient id="hwood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a33"/><stop offset=".45" stop-color="#5b3519"/><stop offset="1" stop-color="#2c170a"/></linearGradient>
 <linearGradient id="hgold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1d58e"/><stop offset=".5" stop-color="#b98a3a"/><stop offset="1" stop-color="#6d4b16"/></linearGradient>
 <linearGradient id="hfade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b0908" stop-opacity=".92"/><stop offset=".48" stop-color="#0b0908" stop-opacity=".55"/><stop offset=".75" stop-color="#0b0908" stop-opacity="0"/></linearGradient>
 <filter id="hblur"><feGaussianBlur stdDeviation="18"/></filter>
</defs>
<rect width="1600" height="760" fill="url(#hbg)"/>
<g opacity=".18">${Array.from({length:22},(_,i)=>`<rect x="${880+i*34}" y="${60+(i%3)*8}" width="${22+(i*7)%12}" height="${170-(i*13)%40}" fill="${["#6b4a2e","#3f2a1a","#7a5a34","#2d3b4a"][i%4]}"/>`).join("")}<rect x="860" y="232" width="760" height="10" fill="#3a2716"/></g>
<rect width="1600" height="760" fill="url(#hlamp)"/>
<path d="M0 520 L1600 470 L1600 760 L0 760Z" fill="url(#hdesk)"/>
<path d="M0 520 L1600 470" stroke="#7a5233" stroke-width="3" opacity=".6"/>
<g transform="translate(900 430) rotate(-6)" filter="url(#hblur)" opacity=".55"><ellipse cx="260" cy="150" rx="340" ry="40" fill="#000"/></g>
<g transform="translate(860 395) rotate(-6)">
 <rect x="-30" y="40" width="640" height="300" fill="#e8dcc2" transform="rotate(4 300 190)" opacity=".7"/>
 <path d="M0 60 Q150 20 300 60 L300 330 Q150 290 0 330Z" fill="url(#hpage)"/>
 <path d="M300 60 Q450 20 600 60 L600 330 Q450 290 300 330Z" fill="url(#hpage2)"/>
 <path d="M300 60 L300 330" stroke="#8b7a5a" stroke-width="2"/>
 ${Array.from({length:9},(_,i)=>`<path d="M40 ${105+i*24} Q150 ${78+i*24} 270 ${105+i*24}" stroke="#7d6e55" stroke-width="2" opacity=".35"/><path d="M330 ${105+i*24} Q450 ${78+i*24} 565 ${105+i*24}" stroke="#7d6e55" stroke-width="2" opacity=".35"/>`).join("")}
 <path d="M-8 336 Q150 296 300 340 Q450 296 608 336 L608 348 Q450 308 300 352 Q150 308 -8 348Z" fill="#5b2f1d"/>
</g>
<ellipse cx="620" cy="640" rx="150" ry="34" fill="#000" opacity=".5" filter="url(#hblur)"/>
<g transform="translate(470 560)">
 <ellipse cx="150" cy="70" rx="150" ry="34" fill="#2b170a"/>
 <rect x="0" y="40" width="300" height="30" fill="url(#hwood)"/>
 <ellipse cx="150" cy="40" rx="150" ry="34" fill="#8a5a33"/>
 <ellipse cx="150" cy="40" rx="120" ry="25" fill="#9b6a3e" opacity=".7"/>
</g>
<g transform="translate(560 430) rotate(-28)">
 <rect x="80" y="40" width="470" height="30" rx="15" fill="url(#hwood)"/>
 <rect x="80" y="44" width="470" height="6" rx="3" fill="#c48d55" opacity=".5"/>
 <rect x="540" y="34" width="40" height="42" rx="14" fill="url(#hwood)"/>
 <rect x="-60" y="-40" width="170" height="190" rx="26" fill="url(#hwood)"/>
 <rect x="-60" y="-40" width="170" height="40" rx="14" fill="#9c6a3c"/>
 <rect x="-60" y="-8" width="170" height="16" fill="url(#hgold)"/>
 <rect x="-60" y="102" width="170" height="16" fill="url(#hgold)"/>
 <rect x="-50" y="-34" width="18" height="176" rx="9" fill="#fff" opacity=".08"/>
</g>
<rect width="1600" height="760" fill="url(#hfade)"/>
</svg>`;

/* Кітапхана сөрелері (қараңғы жолақ үшін) */
window.libSVG=function(seed=7){
  let s=seed; const r=()=>{s=(s*9301+49297)%233280; return s/233280;};
  const cols=["#3b2a1d","#5a3b24","#2a3442","#4a2222","#6b5233","#22303a","#584330","#3a3a2a"];
  let books="";
  for(let row=0;row<4;row++){
    const y=40+row*180; let x=0;
    while(x<1600){const w=14+r()*26,h=110+r()*48; books+=`<rect x="${x.toFixed(0)}" y="${(y+158-h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${cols[Math.floor(r()*cols.length)]}"/>`;
      if(r()>.6) books+=`<rect x="${(x+2).toFixed(0)}" y="${(y+158-h+16).toFixed(0)}" width="${(w-4).toFixed(0)}" height="4" fill="#b8924f" opacity=".55"/>`;
      x+=w+1+(r()>.92?30:0);}
    books+=`<rect x="0" y="${y+158}" width="1600" height="22" fill="#2a1b10"/><rect x="0" y="${y+158}" width="1600" height="3" fill="#6b4a2e" opacity=".6"/>`;
  }
  return `<svg class="scene" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1600" height="760" fill="#120e0b"/>${books}<rect width="1600" height="760" fill="#0c0c0c" opacity=".72"/></svg>`;
};

/* «Жоба туралы» суреті: әділет таразысы және Конституция кітабы */
window.ABOUT_SVG=`<svg viewBox="0 0 480 600" class="aboutart" aria-hidden="true">
<defs>
 <linearGradient id="abg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d2a28"/><stop offset="1" stop-color="#0f0e0d"/></linearGradient>
 <radialGradient id="alight" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#ffffff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
 <linearGradient id="agold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4dca0"/><stop offset=".5" stop-color="#c29a4e"/><stop offset="1" stop-color="#7a561c"/></linearGradient>
 <linearGradient id="acov" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b4d7a"/><stop offset="1" stop-color="#06304f"/></linearGradient>
</defs>
<rect width="480" height="600" fill="url(#abg)"/>
<rect width="480" height="600" fill="url(#alight)"/>
<g stroke="url(#agold)" stroke-width="7" fill="none" stroke-linecap="round">
 <path d="M240 110 V420"/><path d="M90 170 Q240 140 390 170"/>
 <path d="M110 170 L60 300 M110 170 L160 300"/><path d="M370 170 L320 300 M370 170 L420 300"/>
</g>
<circle cx="240" cy="108" r="16" fill="url(#agold)"/>
<path d="M45 300 Q110 350 175 300Z" fill="url(#agold)"/>
<path d="M305 300 Q370 350 435 300Z" fill="url(#agold)"/>
<path d="M190 420 h100 l20 40 h-140z" fill="url(#agold)"/>
<g transform="translate(110 470)">
 <rect x="0" y="0" width="260" height="70" rx="4" fill="url(#acov)"/>
 <rect x="0" y="54" width="260" height="16" fill="#e9e1cf"/>
 <rect x="0" y="62" width="260" height="2" fill="#bdb196"/>
 <text x="130" y="36" text-anchor="middle" font-family="Montserrat,Arial" font-weight="700" font-size="17" fill="#f1d58e" letter-spacing="2">КОНСТИТУЦИЯ</text>
</g>
<ellipse cx="240" cy="560" rx="170" ry="10" fill="#000" opacity=".5"/>
</svg>`;
})();

/* QORǴAN: сот ғимараты (кіріспе бөлімі) */
window.COURT_SVG=`<svg class="courtart" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
 <linearGradient id="csky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9B79C"/><stop offset=".6" stop-color="#E8DCC8"/><stop offset="1" stop-color="#F3ECE0"/></linearGradient>
 <linearGradient id="cstone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D8CCB8"/><stop offset=".5" stop-color="#F5EFE4"/><stop offset="1" stop-color="#CFC1AA"/></linearGradient>
 <linearGradient id="ccol" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#BBAA8E"/><stop offset=".35" stop-color="#F7F2E8"/><stop offset=".7" stop-color="#E4D8C4"/><stop offset="1" stop-color="#A8967A"/></linearGradient>
 <linearGradient id="cshade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2F25" stop-opacity=".55"/><stop offset="1" stop-color="#3A2F25" stop-opacity=".15"/></linearGradient>
</defs>
<rect width="1200" height="560" fill="url(#csky)"/>
<circle cx="980" cy="120" r="70" fill="#FFF6E4" opacity=".7"/>
<path d="M230 170 L600 52 L970 170Z" fill="url(#cstone)" stroke="#B8A68A" stroke-width="3"/>
<path d="M300 158 L600 70 L900 158Z" fill="#E9DFCD"/>
<circle cx="600" cy="122" r="26" fill="none" stroke="#9C7F4F" stroke-width="5"/>
<path d="M588 122h24M600 108v28" stroke="#9C7F4F" stroke-width="4"/>
<rect x="215" y="170" width="770" height="34" fill="url(#cstone)"/>
<rect x="215" y="204" width="770" height="10" fill="#B8A68A"/>
<rect x="240" y="214" width="720" height="250" fill="url(#cshade)"/>
${Array.from({length:8},(_,i)=>{const x=258+i*96;return `<rect x="${x-6}" y="214" width="54" height="16" fill="#E2D6C2"/><rect x="${x}" y="230" width="42" height="222" fill="url(#ccol)"/>${[8,18,28].map(d=>`<path d="M${x+d+2} 232 V450" stroke="#A8967A" stroke-width="1.5" opacity=".5"/>`).join("")}<rect x="${x-6}" y="448" width="54" height="16" fill="#E2D6C2"/>`;}).join("")}
<rect x="190" y="464" width="820" height="22" fill="#E6DBC9"/><rect x="165" y="486" width="870" height="22" fill="#DACDB7"/><rect x="140" y="508" width="920" height="52" fill="#CDBFA6"/>
<rect width="1200" height="560" fill="#2A2018" opacity=".08"/>
</svg>`;

/* 01–04 карточкаларына сурет */
window.cardArt=function(icon,i){
  const g=[["#23443F","#14291F"],["#3B3229","#1F1A14"],["#2C3A48","#161E27"],["#4A3A2E","#221A13"]][i%4];
  return `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="ca${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient><radialGradient id="cl${i}" cx=".7" cy=".2" r=".7"><stop offset="0" stop-color="#E9D3A6" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
  <rect width="400" height="260" fill="url(#ca${i})"/><rect width="400" height="260" fill="url(#cl${i})"/>
  <g transform="translate(150 80) scale(4.2)" color="#D9BE86">${(ICONS[icon]||"").replace('class="ico"','width="24" height="24"').replace('stroke-width="1.6"','stroke-width="1"')}</g></svg>`;
};

/* Нақты фотосуреттер (Unsplash, тегін Unsplash License). Интернет болмаса – SVG сурет көрінеді. */
window.PHOTOS={
 hero:"photo-1589829545856-d10d557cf95f",      /* Әділет мүсіні */
 court:"photo-1568092806323-8ec13dfa9b92",     /* Сот залы */
 a1:"photo-1450101499163-c8848c66ca85",        /* Құжатқа жазу */
 a2:"photo-1618771623063-6c3faa854a61",        /* Төреші балғасы және кітап */
 a3:"photo-1614064641938-3bbee52942c7",        /* Құлып және пернетақта */
 a4:"photo-1505664194779-8beaceb93744",        /* Заң кітаптары */
 band:"photo-1479142506502-19b3a3b7ff33",      /* Кітап шкафы */
 building:"photo-1436450412740-6b988f486c6b",  /* Сот ғимараты */
 justice:"photo-1589994965851-a8f479c573a9",   /* Әділет мүсіні, қылыш */
 gavel:"photo-1555374018-13a8994ab246"         /* Балға */
};
window.photo=function(key,w=1600,cls="scene photo"){
  const id=PHOTOS[key]; if(!id) return "";
  return `<img class="${cls}" src="https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=72" alt="" loading="${key==="hero"?"eager":"lazy"}" decoding="async" onerror="this.remove()">`;
};
