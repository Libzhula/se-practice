import { chromium } from '/home/alexandr/Apps/codex/budet/node_modules/playwright/index.mjs';
import { execFileSync, spawn } from 'node:child_process';
import { mkdtemp, mkdir, copyFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import path from 'node:path';
import assert from 'node:assert/strict';
const project=path.resolve(process.argv[2]),repo=path.resolve(project,'../..'),ev=path.resolve(project,'../evidence');
const temp=await mkdtemp('/tmp/tempo-post-review-'),copy=path.join(temp,'project');await mkdir(copy);
for(const f of execFileSync('git',['ls-files','--','sis-05/project'],{cwd:repo,encoding:'utf8'}).trim().split('\n')){
 const rel=path.relative(project,path.resolve(repo,f));if(rel.startsWith('..'))throw Error('Bad source path');const dest=path.join(copy,rel);await mkdir(path.dirname(dest),{recursive:true});await copyFile(path.resolve(repo,f),dest);
}
const probe=createServer();await new Promise(resolve=>probe.listen(0,'127.0.0.1',resolve));const port=probe.address().port;await new Promise(resolve=>probe.close(resolve));
const server=spawn('python3',['-B','app.py','--db',path.join(temp,'fictional.sqlite3'),'--port',String(port)],{cwd:copy,stdio:['ignore','pipe','pipe']});let stderr='';server.stderr.on('data',d=>{stderr+=d});
let browser;const results=[];const origin=`http://127.0.0.1:${port}`;
try{
 let healthy=false;for(let i=0;i<100;i++){if(server.exitCode!==null)throw Error(stderr);try{if((await fetch(origin+'/api/state')).ok){healthy=true;break}}catch{}await new Promise(r=>setTimeout(r,100));}assert.ok(healthy,'CLI server did not start');results.push('PASS: CLI starts from a fresh copy of tracked project files; database is temporary.');
 browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:1240,height:950}});const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto(origin);await page.locator('#employee-name').fill('Browser Example');await page.locator('#employee-form button').click();await page.waitForFunction(()=>document.querySelector('#team-count').textContent==='1');
 await page.locator('#employees input[data-employee]').fill('Fictional browser check');await page.getByRole('button',{name:'Запустить таймер: Browser Example',exact:true}).click();await page.getByRole('button',{name:'Остановить таймер: Browser Example',exact:true}).waitFor();results.push('PASS: overview creates a fictional employee and starts a timer.');
 await page.getByRole('link',{name:'Открыть трекер: Browser Example',exact:true}).click();await page.waitForFunction(()=>document.querySelector('#timer-action').textContent.includes('Завершить'));await page.locator('#timer-action').click();await page.waitForFunction(()=>document.querySelector('#timer-action').textContent.includes('Начать'));assert.match(await page.locator('#personal-entries').innerText(),/Fictional browser check/);results.push('PASS: personal view reads the same active timer, stops it and displays its history.');
 await page.screenshot({path:path.join(ev,'post-review-ui.png'),fullPage:true});await page.goto(origin);await page.waitForFunction(()=>document.querySelector('#team-count').textContent==='1'&&document.querySelector('#active-count').textContent==='0');
 let blocked=0;const block=()=>{blocked++};await page.route('**/api/state',block);const t=performance.now();await page.locator('#refresh-report').click();assert.equal(await page.locator('#refresh-report').isDisabled(),true);await page.waitForFunction(()=>!document.querySelector('#refresh-report').disabled&&document.querySelector('#message').textContent.includes('вовремя'),{},{timeout:18000});const elapsed=Math.round(performance.now()-t);assert.ok(elapsed>=9000&&elapsed<18000);assert.equal(blocked,1);results.push(`PASS: intercepted pending browser GET aborts after ${elapsed} ms; button unlocks; no automatic retry (${blocked} request).`);await page.screenshot({path:path.join(ev,'post-review-timeout.png'),fullPage:true});assert.deepEqual(errors,[]);results.push('PASS: browser page errors = 0.');
 await writeFile(path.join(ev,'post-review-browser.json'),JSON.stringify({source_head:execFileSync('git',['rev-parse','HEAD'],{cwd:repo,encoding:'utf8'}).trim(),timestamp:new Date().toISOString(),scope:'New post-review smoke test from fresh tracked-file copy; pending GET is intercepted by Playwright, not a measured real network outage.',results},null,2)+'\n');console.log(results.join('\n'));
}finally{await browser?.close();server.kill('SIGTERM');}
