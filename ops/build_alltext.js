// node ops/build_alltext.js：用 data.js 重寫 startups.html 底部的全部紀錄文字版
const fs=require('fs');global.window={};eval(fs.readFileSync('data.js','utf8'));const S=window.SITE;
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let o='<details id="alltext"><summary>全部紀錄文字版 / All records</summary>\n';
for(const s of S.sections)for(const u of s.subs){o+=`<h3 id="t${u.id}">${e(s.zh)}・${e(u.zh)} / ${e(s.en)} · ${e(u.en)}</h3>\n`;
for(const r of u.rec)o+=`<p>${r.d} ${e(r.zh[0])}。${e(r.zh[1])} ${r.u?`<a href="${e(r.u)}">${e(r.s)}</a>`:e(r.s)}</p>\n<p lang="en">${e(r.en[0])}. ${e(r.en[1])}</p>\n`;}
o+='</details>';const t=fs.readFileSync('startups.html','utf8');const i=t.indexOf('<details id="alltext">'),j=t.indexOf('</details>',i)+10;
fs.writeFileSync('startups.html',t.slice(0,i)+o+t.slice(j));
