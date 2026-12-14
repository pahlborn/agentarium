// Run from the repository root with Playwright and a local checkout only.
'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const names=['feld','pilot/github-live'];
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']});
 try{
  for(const name of names){
   const page=await browser.newPage({hasTouch:true,serviceWorkers:'block'});
   const errors=[];
   page.on('pageerror',err=>errors.push(err.message));
   await page.route('**/*',r=>{
    const url=new URL(r.request().url());
    const file=path.resolve(root,'.'+url.pathname);
    if(url.origin!=='http://localhost'||!file.startsWith(root+path.sep))return r.abort();
    return r.fulfill({path:file});
   });
   await page.goto('http://localhost/'+name+'/index.html');
   const editor=page.locator('#agRing [data-wer=lexa]');
   await editor.waitFor({timeout:10000});
   for(const [width,height] of [[1366,768],[820,1180],[1180,820],[390,844]]){
    await page.setViewportSize({width,height});
    await page.waitForTimeout(600);
    assert.equal(await editor.count(),1);
    const overlap=await editor.evaluate(el=>{
     const a=el.getBoundingClientRect();
     return [...el.parentElement.children].filter(other=>{
      const b=other.getBoundingClientRect();
      return other!==el&&b.left<a.right&&a.left<b.right&&b.top<a.bottom&&a.top<b.bottom;
     }).map(other=>other.textContent);
    });
    assert.deepEqual(overlap,[]);
    await editor.tap({timeout:4000});
    await page.waitForTimeout(400);
    const card=page.locator('#agSteck.auf');
    assert.equal(await card.count(),1);
    assert.match(await card.textContent(),/lexaRedaktionedit-with-lexa/);
    const box=await card.boundingBox();
    assert.ok(box.x>=0&&box.x+box.width<=width&&box.y>=0&&box.y+box.height<=height);
    await page.touchscreen.tap(22,120);
    assert.equal(await card.count(),0);
    console.log('PASS',name,width,height);
   }
   assert.deepEqual(errors,[]);
   await page.close();
  }
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
