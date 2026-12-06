const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:800,height:800}});
await p.goto('file:///tmp/scene/scene.html');const fps=30,n=8*fps;
for(let i=0;i<n;i++){await p.evaluate(t=>frame(t),i/fps);await p.locator('#c').screenshot({path:`/tmp/scene/f/${String(i).padStart(4,'0')}.png`});}
await b.close()})();
