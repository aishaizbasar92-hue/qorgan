/* QORǴAN – логика: жағдайды талдау, сілтемені тексеру, ИИ чат */
(function(){
const norm = s => (" " + String(s||"").toLowerCase().replace(/ё/g,"е").replace(/[«»"“”.,!?;:()\[\]]/g," ").replace(/\s+/g," ") + " ");

/* ---------- 1. Жағдайды талдау ---------- */
function analyze(text){
  const t = norm(text);
  const cats = [];
  for(const c of CATEGORIES){
    let s = 0;
    for(const k of c.kw){ if(t.includes(k.toLowerCase())) s += k.length > 5 ? 2 : 1; }
    if(s>0) cats.push({c, s});
  }
  cats.sort((a,b)=>b.s-a.s);
  const top = cats.slice(0,3);
  const artScore = {};
  top.forEach((x,i)=> x.c.arts.forEach((n,j)=>{ artScore[n]=(artScore[n]||0) + (6-i*2) - j*0.5; }));
  for(const a of ARTICLES){
    const words = a.k.split(" ").filter(w=>w.length>=4);
    let s=0; for(const w of words){ if(t.includes(w)) s+=1; }
    if(s) artScore[a.n]=(artScore[a.n]||0)+s;
  }
  const m = t.match(/(\d{1,2})\s*-?\s*(бап|баб|стат|ст\b)/) || t.match(/(бап|статья|ст\.?)\s*(\d{1,2})/);
  if(m){ const n = parseInt(m[1]) || parseInt(m[2]); if(n>=1&&n<=96) artScore[n]=(artScore[n]||0)+20; }
  const arts = Object.entries(artScore).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([n])=>ARTICLES.find(a=>a.n==n)).filter(Boolean);
  return {cats: top.map(x=>x.c), arts};
}

/* ---------- 2. Сілтемені тексеру ---------- */
const OFFICIAL = ["kaspi.kz","halykbank.kz","homebank.kz","egov.kz","gov.kz","jusan.kz","bcc.kz","forte.kz","freedombank.kz","bereke.kz","olx.kz","kolesa.kz","krisha.kz","akorda.kz","zan.kz","adilet.zan.kz","eotinish.kz","enbek.kz","aues.kz","aues-promo.kz","google.com","youtube.com","apple.com","microsoft.com","telegram.org","t.me","whatsapp.com","wa.me","instagram.com","facebook.com","tiktok.com","wildberries.ru","ozon.kz","2gis.kz","kazpost.kz","beeline.kz","kcell.kz","tele2.kz","altel.kz","github.com","wikipedia.org","virustotal.com"];
const BRANDS = ["kaspi","halyk","homebank","egov","jusan","freedom","forte","bereke","olx","kolesa","krisha","kazpost","beeline","kcell","telegram","whatsapp","instagram","google","apple","microsoft","wildberries","ozon","tiktok","facebook","gosuslugi","akorda","binance"];
const SHORT = ["bit.ly","tinyurl.com","clck.ru","cutt.ly","t.ly","goo.su","is.gd","rb.gy","shorturl.at","ow.ly","tiny.cc","u.to","qps.ru","v.gd","bit.do","lnkd.in","surl.li","vk.cc"];
const BADTLD = ["xyz","top","click","live","icu","buzz","online","site","fun","rest","monster","cfd","sbs","cyou","quest","gq","tk","ml","ga","cf","work","zip","mov","country","kim","loan","win","bid","review"];
const SECOND = ["gov.kz","com.kz","edu.kz","org.kz","net.kz","co.uk","com.ru","org.ru","com.ua","co.kr"];
const KEYW = ["login","signin","verify","verification","secure","account","update","confirm","bonus","prize","gift","free","promo","win","password","wallet","crypto","bank","otp","card","payment","oplata","priz","vyigr","kompensac","viplat","podarok","subsid","lottery","claim","airdrop","unlock"];
const BADEXT = [".apk",".exe",".scr",".bat",".msi",".cmd",".vbs",".jar",".js",".zip",".rar",".7z",".dmg",".pkg"];

function lev(a,b){const m=[];for(let i=0;i<=b.length;i++)m[i]=[i];for(let j=0;j<=a.length;j++)m[0][j]=j;for(let i=1;i<=b.length;i++)for(let j=1;j<=a.length;j++)m[i][j]=b[i-1]==a[j-1]?m[i-1][j-1]:Math.min(m[i-1][j-1]+1,m[i][j-1]+1,m[i-1][j]+1);return m[b.length][a.length];}
function regDomain(host){const p=host.split(".");if(p.length<=2)return host;const last2=p.slice(-2).join(".");if(SECOND.includes(last2))return p.slice(-3).join(".");return last2;}

function classify(raw){
  const s = String(raw||"").trim();
  if(/^WIFI:/i.test(s)) return {type:"wifi"};
  if(/^BEGIN:VCARD/i.test(s)) return {type:"vcard"};
  if(/^(tel|sms|smsto):/i.test(s)) return {type:"phone"};
  if(/^mailto:/i.test(s)) return {type:"mail"};
  if(/^(javascript|data|vbscript|file|intent):/i.test(s)) return {type:"script"};
  if(/^[a-z][a-z0-9+.-]*:\/\//i.test(s) || /^[\w-]+(\.[\w-]+)+(\/|$|\?|:)/i.test(s) || /^www\./i.test(s)) return {type:"url"};
  return {type:"text"};
}


const EN_RX=[
[/^Ссылка-скрипт или локальный файл.*$/,"Script or local-file link (javascript:/data:) – very dangerous."],
[/^Открытая Wi-Fi сеть без пароля \((.*)\) – трафик могут перехватить\.$/,"Open Wi-Fi network without a password ($1) – traffic can be intercepted."],
[/^Шифрование WEP устарело и ненадёжно\.$/,"WEP encryption is outdated and weak."],
[/^Wi-Fi сеть защищена паролем \((.*)\)\.$/,"Wi-Fi network is password-protected ($1)."],
[/^Не входите в банк через публичный Wi-Fi\.$/,"Do not log into your bank over public Wi-Fi."],
[/^QR предлагает звонок\/SMS.*$/,"The QR code starts a call/SMS. Check the number and beware of paid short numbers."],
[/^QR предлагает написать письмо.*$/,"The QR code starts an email – check the recipient."],
[/^Это визитка \(vCard\), а не ссылка\.$/,"This is a contact card (vCard), not a link."],
[/^Это обычный текст, а не ссылка\.$/,"This is plain text, not a link."],
[/^В тексте есть число, похожее на номер карты\.$/,"The text contains a number that looks like a card number."],
[/^Некорректный формат ссылки\.$/,"Invalid link format."],
[/^Незащищённое HTTP-соединение \(нет HTTPS\)\.$/,"Unencrypted HTTP connection (no HTTPS)."],
[/^Есть шифрование HTTPS.*$/,"HTTPS encryption present (but it does not prove the site is honest)."],
[/^Вместо домена используется IP-адрес\.$/,"An IP address is used instead of a domain."],
[/^Punycode-домен.*$/,"Punycode domain – may imitate a real site with look-alike letters."],
[/^В домене не латинские символы.*$/,"The domain contains non-Latin characters (e.g. Cyrillic “а” instead of Latin “a”)."],
[/^В ссылке есть «@».*$/,"The link contains “@” – the real address comes after it."],
[/^Нестандартный порт: (.*)$/,"Non-standard port: $1"],
[/^Слишком много поддоменов \((.*)\)\.$/,"Too many subdomains ($1)."],
[/^В домене много дефисов\.$/,"Many hyphens in the domain."],
[/^Слишком длинная ссылка\.$/,"Very long link."],
[/^Сокращённая ссылка.*$/,"Shortened link – you can't see where it leads."],
[/^Доменная зона, часто используемая мошенниками: (.*)$/,"Domain zone often used by scammers: $1"],
[/^Домен есть в списке официальных: (.*)$/,"Domain is on the official list: $1"],
[/^Использует бренд «(.*)», но домен не официальный \((.*)\)\.$/,"Uses the “$1” brand, but the domain is not official ($2)."],
[/^«(.*)» очень похож на «(.*)» \(тайпсквоттинг\)\.$/,"“$1” looks very similar to “$2” (typosquatting)."],
[/^Слова, типичные для фишинга \(login, verify, bonus, prize…\): (.*)$/,"Typical phishing words (login, verify, bonus, prize…): $1"],
[/^Ссылка скачивает файл \((.*)\) – возможен вирус\.$/,"The link downloads a file ($1) – possible virus."],
[/^Есть параметр перенаправления на другой сайт\.$/,"Contains a redirect to another site."]];
function enT(ru){for(const [rx,en] of EN_RX){if(rx.test(ru))return ru.replace(rx,en);}return ru;}

function checkLink(raw, L){
  const r = {raw:String(raw||"").trim(), score:0, flags:[], good:[], host:"", kind:"url"};
  const kk = L==="kk";
  const pick=(kz,ru)=>kk?kz:(L==="en"?enT(ru):ru);
  const add=(p,kz,ru)=>{r.score+=p;r.flags.push(pick(kz,ru));};
  const ok=(kz,ru)=>r.good.push(pick(kz,ru));
  const cls = classify(r.raw); r.kind = cls.type;
  if(!r.raw){return r;}
  if(cls.type==="script"){add(80,"Бағдарламалық код немесе жергілікті файл сілтемесі (javascript:/data:) – өте қауіпті.","Ссылка-скрипт или локальный файл (javascript:/data:) – очень опасно.");return fin(r);}
  if(cls.type==="wifi"){
    const enc=(r.raw.match(/T:([^;]*)/i)||[])[1]||""; const ssid=(r.raw.match(/S:([^;]*)/i)||[])[1]||"?";
    r.host=ssid;
    if(!enc||/nopass/i.test(enc)) add(35,"Құпиясөзсіз ашық Wi-Fi желісі ("+ssid+") – трафикті ұстап алуы мүмкін.","Открытая Wi-Fi сеть без пароля ("+ssid+") – трафик могут перехватить.");
    else if(/WEP/i.test(enc)) add(25,"WEP шифрлауы ескірген және әлсіз.","Шифрование WEP устарело и ненадёжно.");
    else ok("Wi-Fi желісі құпиясөзбен қорғалған ("+enc+").","Wi-Fi сеть защищена паролем ("+enc+").");
    add(5,"Қоғамдық Wi-Fi арқылы банк қосымшасына кірмеңіз.","Не входите в банк через публичный Wi-Fi.");
    return fin(r);
  }
  if(cls.type==="phone"){add(15,"QR телефон нөміріне қоңырау/SMS жіберуді ұсынады. Нөмірді тексеріңіз, ақылы қысқа нөмірлерден сақ болыңыз.","QR предлагает звонок/SMS. Проверьте номер, остерегайтесь платных коротких номеров.");return fin(r);}
  if(cls.type==="mail"){add(5,"QR электрондық хат жазуды ұсынады – алушыны тексеріңіз.","QR предлагает написать письмо – проверьте адресата.");return fin(r);}
  if(cls.type==="vcard"){ok("Бұл байланыс картасы (vCard), сілтеме емес.","Это визитка (vCard), а не ссылка.");return fin(r);}
  if(cls.type==="text"){ok("Бұл қарапайым мәтін, сілтеме емес.","Это обычный текст, а не ссылка.");
    if(/(\d[ -]?){16}/.test(r.raw)) add(30,"Мәтінде карта нөміріне ұқсас сан бар.","В тексте есть число, похожее на номер карты.");
    return fin(r);}

  let s=r.raw; if(!/^[a-z][a-z0-9+.-]*:\/\//i.test(s)) s="http://"+s;
  let u; try{u=new URL(s);}catch(e){add(40,"Сілтеме форматы дұрыс емес.","Некорректный формат ссылки.");return fin(r);}
  const host=u.hostname.toLowerCase(); r.host=host;
  const reg=regDomain(host); r.reg=reg;
  const isOfficial = OFFICIAL.some(d=>host===d||host.endsWith("."+d));
  if(u.protocol==="http:") add(20,"Шифрланбаған HTTP байланыс (HTTPS жоқ).","Незащищённое HTTP-соединение (нет HTTPS).");
  else ok("HTTPS шифрлауы бар (бірақ бұл сайттың адалдығына кепілдік емес).","Есть шифрование HTTPS (но это не гарантия честности сайта).");
  if(/^\d{1,3}(\.\d{1,3}){3}$/.test(host)||host.includes(":")) add(35,"Домен орнына IP-мекенжай қолданылған.","Вместо домена используется IP-адрес.");
  if(host.includes("xn--")) add(35,"Punycode домен – әріптері ұқсас жалған сайт болуы мүмкін.","Punycode-домен – возможна подмена похожими буквами.");
  if(/[^\x00-\x7F]/.test(host)) add(35,"Доменде латын емес әріптер бар (мысалы, кириллица «а» латын «a» орнына).","В домене не латинские символы (например, кириллическая «а» вместо латинской).");
  if(u.username||r.raw.includes("@")&&!/^mailto/i.test(r.raw)) add(30,"Сілтемеде «@» бар – нақты мекенжай «@»-дан кейін тұрады.","В ссылке есть «@» – реальный адрес идёт после «@».");
  if(u.port && !["80","443"].includes(u.port)) add(10,"Стандарт емес порт: "+u.port,"Нестандартный порт: "+u.port);
  const parts=host.split("."); if(parts.length>4) add(10,"Тым көп поддомен ("+parts.length+").","Слишком много поддоменов ("+parts.length+").");
  if((reg.match(/-/g)||[]).length>=2) add(10,"Доменде көп дефис бар.","В домене много дефисов.");
  if(r.raw.length>120) add(5,"Сілтеме тым ұзын.","Слишком длинная ссылка.");
  if(SHORT.some(d=>host===d||host.endsWith("."+d))) add(20,"Қысқартылған сілтеме – қайда апаратыны көрінбейді.","Сокращённая ссылка – не видно, куда она ведёт.");
  const tld=parts[parts.length-1]; if(BADTLD.includes(tld)) add(15,"Алаяқтар жиі қолданатын домен аймағы: ."+tld,"Доменная зона, часто используемая мошенниками: ."+tld);
  if(isOfficial) ok("Ресми домен тізімінде бар: "+reg,"Домен есть в списке официальных: "+reg);
  else{
    const label=reg.split(".")[0];
    for(const b of BRANDS){
      if(host.includes(b)){add(45,"«"+b+"» брендін пайдаланады, бірақ ресми домен емес ("+reg+").","Использует бренд «"+b+"», но домен не официальный ("+reg+").");break;}
      const d=lev(label,b); if(d>0&&d<=2&&label.length>=4&&b.length>=4){add(45,"«"+label+"» – «"+b+"» атауына өте ұқсас (тайпсквоттинг).","«"+label+"» очень похож на «"+b+"» (тайпсквоттинг).");break;}
    }
  }
  const pathq=(u.pathname+u.search).toLowerCase(); let kw=0;
  for(const k of KEYW){ if(pathq.includes(k)||(!isOfficial&&host.includes(k))){kw++;} }
  if(kw) add(Math.min(kw*8,24),"Фишингке тән сөздер бар (login, verify, bonus, prize…): "+kw,"Слова, типичные для фишинга (login, verify, bonus, prize…): "+kw);
  if(BADEXT.some(e=>u.pathname.toLowerCase().endsWith(e))) add(40,"Сілтеме файл жүктейді ("+u.pathname.split(".").pop()+") – вирус болуы мүмкін.","Ссылка скачивает файл (."+u.pathname.split(".").pop()+") – возможен вирус.");
  if(/redirect|url=|goto=|next=http|r=http/i.test(u.search)) add(10,"Басқа сайтқа бағыттау параметрі бар.","Есть параметр перенаправления на другой сайт.");
  if(isOfficial) r.score=Math.max(0,r.score-25);
  return fin(r);
}
function fin(r){r.score=Math.max(0,Math.min(100,Math.round(r.score)));r.level=r.score>=50?"bad":r.score>=20?"warn":"ok";return r;}

/* ---------- 3. Офлайн ИИ ---------- */
function findArticleNum(t){
  const m = t.match(/(\d{1,2})\s*-?\s*(бап|баб|стат|ст\b|art)/) || t.match(/(бап|статья|статьи|статью|ст\.?|article)\s*№?\s*(\d{1,2})/);
  if(!m) return null; const n=parseInt(m[1])||parseInt(m[2]); return (n>=1&&n<=96)?n:null;
}
function offlineReply(text, L){
  const T=I18N[L], t=norm(text);
  if(/^\s*(сәлем|салем|привет|здравств|hello|hi|hey|ассалау|қайырлы)/.test(t.trim())) return T.ai_greet;
  if(/(рахмет|рақмет|спасибо|благодар|thanks)/.test(t)) return T.ai_thanks;
  const n=findArticleNum(t);
  if(n){const a=ARTICLES.find(x=>x.n===n); const sec=SECTIONS.find(s=>s.id===a.s);
    return `📜 ${L==="en"?"Article "+n:n+"-"+(L==="kk"?"бап":"я статья")} · ${a.t[L]}\n(${sec.roman} ${L==="kk"?"бөлім":L==="en"?"section":"раздел"}: ${sec[L]})\n\n${a.x[L]}`;}
  for(const g of GLOSSARY){
    const terms=[g.kk,g.ru,g.en].map(x=>x.toLowerCase());
    if(terms.some(x=>t.includes(" "+x.split(" ")[0].slice(0,Math.max(5,Math.min(x.length,8)))))&&/(дегеніміз|деген не|не деген|что такое|что значит|это|мағынасы|түсіндір|объясн|деген|what is|what does|meaning|explain)/.test(t))
      return `📘 ${g[L]} (${g.en})\n${g.d[L]}`;
  }
  const res=analyze(text);
  if(!res.cats.length && !res.arts.length) return T.ai_unknown;
  let out="";
  if(res.cats.length){const c=res.cats[0];
    out+=`${T.ai_found} ${c.icon} ${c.t[L]}\n\n${T.ai_arts}\n`;
    res.arts.slice(0,4).forEach(a=>{out+=`• ${L==="en"?"Art. "+a.n:a.n+"-"+(L==="kk"?"бап":"я ст.")} – ${a.t[L]}\n`;});
    out+=`\n⚖️ ${c.laws[L].slice(0,3).join("; ")}\n\n${T.ai_todo}\n`;
    c.steps[L].slice(0,4).forEach((s,i)=>{out+=`${i+1}. ${s}\n`;});
    if(c.contacts.length) out+=`\n📞 ${c.contacts.join(", ")}`;
    out+=`\n\n${T.ai_more}`;
  } else {
    out+=`${T.ai_arts}\n`; res.arts.slice(0,3).forEach(a=>{out+=`\n📜 ${a.n}. ${a.t[L]}\n${a.x[L]}\n`;});
  }
  return out;
}

/* ---------- 4. Онлайн ИИ (Anthropic Claude) ---------- */
async function onlineReply(history, L, key, model){
  const last=history[history.length-1].content;
  const res=analyze(last);
  const ctx=res.arts.map(a=>`Бап/Статья ${a.n} (${a.t.kk} / ${a.t.ru}): ${a.x[L]}`).join("\n");
  const cat=res.cats[0]?`Ұқсас санат: ${res.cats[0].t[L]}. Басқа заңдар: ${res.cats[0].laws[L].join("; ")}`:"";
  const sys=`Сен – «Ақыл», QORǴAN құқықтық көмекшісісің (Қазақстан). Пайдаланушыға ${L==="kk"?"қазақ":L==="en"?"ағылшын":"орыс"} тілінде қарапайым, нақты және мейірімді жауап бер.
Тек Қазақстан Республикасының 2026 жылғы Конституциясына (1 шілдеден күшіне енген, 96 бап) және ҚР заңдарына сүйен. Бап нөмірлерін көрсет. Білмесең – болжама, adilet.zan.kz тексеруге кеңес бер.
Жауап құрылымы: 1) Қысқаша түсіндірме 2) Қатысты баптар/заңдар 3) Қадамдар 4) Қайда хабарласу. Сен ресми заң кеңесі емессің – маңызды жағдайда адвокатқа жүгінуге кеңес бер. Жеке деректерді сұрама.
Жергілікті базадан табылған мәлімет:\n${ctx}\n${cat}`;
  const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},
    body:JSON.stringify({model:model||"claude-sonnet-5-5",max_tokens:1200,system:sys,messages:history.slice(-12)})});
  if(!r.ok) throw new Error("HTTP "+r.status);
  const j=await r.json(); return (j.content||[]).map(c=>c.text||"").join("").trim();
}

window.Engine={analyze,checkLink,classify,offlineReply,onlineReply,norm};
})();
