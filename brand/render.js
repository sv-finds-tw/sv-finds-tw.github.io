const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const v=process.argv[2],src=process.argv[3]||'short.html',dir='f_'+v;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280}});
p.on('pageerror',e=>console.error('ERR',e.message));
await p.goto('file://'+path.resolve(src)+'#'+v);await p.evaluate(()=>document.fonts.ready);
for(let i=0;i<450;i++){await p.evaluate(t=>window.setT(t),i/30);await p.screenshot({path:path.join(dir,String(i+1).padStart(5,'0')+'.jpg'),type:'jpeg',quality:86});}
await b.close();})();
