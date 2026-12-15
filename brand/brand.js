const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:2048,height:2000}});
for(const l of ['zh','en']){await p.goto('file://'+__dirname+'/brand.html#'+l);await p.reload();await p.waitForTimeout(400);
await (await p.$('#av')).screenshot({path:__dirname+`/avatar-${l}.png`});await (await p.$('#bn')).screenshot({path:__dirname+`/banner-${l}.png`});}
await b.close()})();
