import { chromium } from '/home/alexandr/Apps/codex/budet/node_modules/playwright/index.mjs';
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const [mode,root]=process.argv.slice(2), started=new Date().toISOString(), tick=performance.now();
const directory=path.join(root,mode==='sis06'?'code':'app'),ev=path.join(root,'evidence');
const server=createServer(async(req,res)=>{try {const file=path.resolve(directory,'.'+decodeURIComponent(req.url==='/'?'/index.html':req.url));if(!file.startsWith(directory+'/'))throw Error();const b=await readFile(file);res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css'})[path.extname(file)]||'application/octet-stream');res.end(b);}catch {res.statusCode=404;res.end('Not found');}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
const lines=[];
try {
 browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:1240,height:950}});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));await page.goto(`http://127.0.0.1:${server.address().port}/`);
 if(mode==='baseline') {await page.screenshot({path:path.join(ev,'baseline.png'),fullPage:true}); lines.push('PASS: empty new starting page captured before local implementation transfer. This is a reconstruction on '+started+', not the initial development baseline.');}
 if(mode==='week12'){
  const bookings=await page.locator('#bookings').innerText();
  const cases=[['T1','11:30','60','no','available'],['T2','10:30','60','no','overlap'],['T3','11:30','60','yes','room_blocked'],['T4','11:30','0','no','invalid_time'],['T5','11:30','121','no','too_long'],['T6','08:00','30','no','past_time'],['T7','13:00','60','no','available']];
  for(const [id,start,duration,blocked,expected] of cases){await page.locator('[name=start]').fill(start);await page.locator('[name=durationMinutes]').fill(duration);await page.locator('[name=now]').fill('09:00');await page.locator('[name=roomBlocked]').selectOption(blocked);await page.locator('button').click();const actual=(await page.locator('#result p').nth(1).innerText()).replace('Reason code: ','');assert.equal(actual,expected);lines.push(`${id}\t${actual}\tPASS`);if(id==='T1')await page.screenshot({path:path.join(ev,'code-desktop.png'),fullPage:true});}
  assert.equal(await page.locator('#bookings').innerText(),bookings);assert.match(bookings,/B1: 10:00–11:00/);assert.match(bookings,/B2: 14:00–15:00/);lines.push('T8\tunchanged: '+bookings.replaceAll('\n','; ')+'\tPASS');
  await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));await page.screenshot({path:path.join(ev,'code-narrow.png'),fullPage:true});
 }
 if(mode==='sis06'){
  const cases=JSON.parse(await readFile(path.join(ev,'common-cases.json'),'utf8'));
  for(const c of cases){await page.locator('[name=quantity]').fill(c.quantity);await page.locator('[name=service]').selectOption(c.service);for(let i=0;i<(c.repeat||1);i++){await page.locator('button').click();const actual=await page.locator('#result').getAttribute('data-result');assert.equal(actual,c.expected);lines.push(`${c.id}${c.repeat?' repeat '+(i+1):''}\t${actual}\tPASS`);}if(c.id==='T3')await page.screenshot({path:path.join(ev,'code-demo.png'),fullPage:true});}
  await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));await page.screenshot({path:path.join(ev,'code-mobile.png'),fullPage:true});
 }
 assert.deepEqual(errors,[]);lines.push('page errors: 0');
} finally {await browser?.close();server.close();}
const record={started,finished:new Date().toISOString(),elapsed_seconds:Math.round((performance.now()-tick)/1000),scope:'Repeated verification/import workflow, not original development timing',browser:'Chromium via existing local Playwright installation'};
await writeFile(path.join(ev,`local-browser-${mode}.log`),lines.join('\n')+'\n');await writeFile(path.join(ev,`local-browser-${mode}-timing.json`),JSON.stringify(record,null,2)+'\n');console.log(lines.join('\n'));
