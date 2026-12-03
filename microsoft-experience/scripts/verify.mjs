import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const artifacts = resolve(root, 'artifacts');
await mkdir(artifacts, { recursive: true });
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };
const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    let file = resolve(dist, '.' + decodeURIComponent(url.pathname));
    if (file !== dist && !file.startsWith(dist + sep)) throw new Error('Invalid path');
    if (!extname(file)) file = resolve(dist, 'index.html');
    response.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' });
    response.end(await readFile(file));
  } catch { response.writeHead(404);response.end('Not found'); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
let browser;
const results = [];
const errors = [];
let blocker;
async function test(name, fn) {
  try {await fn();results.push({name,status:'passed'});console.log(`PASS ${name}`);}
  catch(error) {results.push({name,status:'failed',error:error.message});throw error;}
}

try {
  const executablePath = process.env.CHROME_PATH || ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/chromium', '/usr/bin/google-chrome'].find(existsSync);
  browser = process.env.BROWSER_CDP_URL ? await chromium.connectOverCDP(process.env.BROWSER_CDP_URL) : await chromium.launch({ executablePath, headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto(origin, { waitUntil: 'networkidle' });
  await page.locator('.loading-screen').waitFor({state:'detached',timeout:12000});
  await test('All twelve complete scenes mount', async()=>assert.equal(await page.locator('main > section').count(),12));
  await test('Real WebGL scene is available',async()=>assert.equal(await page.locator('.world canvas').count(),1));
  await page.screenshot({path:resolve(artifacts,'desktop-hero.png')});
  const ids = await page.locator('main > section').evaluateAll(elements=>elements.map(el=>el.id));
  await test('Every scene anchor navigates and updates progress',async()=>{
    for(let i=0;i<ids.length;i++) {
      await page.getByRole('button',{name:`Scène ${i+1} :`,exact:false}).click();
      await page.waitForTimeout(350);
      assert.equal(await page.locator('.scene-rail button[aria-current="step"]').getAttribute('aria-label'),`Scène ${i+1} : ${await page.locator(`#${ids[i]}`).getAttribute('aria-label')}`);
      await page.screenshot({path:resolve(artifacts,`scene-${String(i+1).padStart(2,'0')}.png`)});
    }
  });
  await page.getByRole('button',{name:'Scène 4 :',exact:false}).click();
  await test('All timeline milestones reveal content',async()=>{
    for(const year of ['1975','1985','2010','2014','2023','2026']) {
      await page.getByRole('tab',{name:year,exact:true}).click();await page.waitForTimeout(400);
      assert.match(await page.locator('#timeline-detail').innerText(),new RegExp(year));
    }
  });
  await page.getByRole('button',{name:'Scène 5 :',exact:false}).click();
  await test('Three leadership profiles work',async()=>{
    for(const name of ['Bill Gates','Paul Allen','Satya Nadella']){
      await page.locator('.leader-selector').getByRole('button',{name:new RegExp(name)}).click();await page.waitForTimeout(550);
      assert.match(await page.locator('.portrait-caption').innerText(),new RegExp(name));
    }
  });
  await page.getByRole('button',{name:'Scène 6 :',exact:false}).click();
  await test('All six product panels work',async()=>{
    const buttons=page.locator('.product-selector button');
    for(let i=0;i<6;i++){await buttons.nth(i).click();await page.waitForTimeout(450);assert.equal(await buttons.nth(i).getAttribute('aria-pressed'),'true');assert.ok((await page.locator('.product-detail').innerText()).length>100);}
  });
  await page.getByRole('button',{name:'Scène 8 :',exact:false}).click();
  await test('Organization diagram nodes work',async()=>{
    const buttons=page.locator('.org-diagram button');
    for(let i=0;i<4;i++){await buttons.nth(i).click();await page.waitForTimeout(400);assert.equal(await buttons.nth(i).getAttribute('aria-pressed'),'true');}
  });
  await page.getByRole('button',{name:'Scène 9 :',exact:false}).click();
  await test('Before and after comparison responds',async()=>{
    const slider=page.getByRole('slider');await slider.focus();await slider.press('Home');for(let i=0;i<25;i++)await slider.press('ArrowRight');assert.match(await page.locator('.comparison-after').getAttribute('style'),/25%/);await slider.press('End');for(let i=0;i<25;i++)await slider.press('ArrowLeft');assert.match(await page.locator('.comparison-after').getAttribute('style'),/75%/);
  });
  await page.getByRole('button',{name:'Scène 10 :',exact:false}).click();
  await test('All four SWOT quadrants work',async()=>{
    const buttons=page.locator('.swot-grid button');for(let i=0;i<4;i++){await buttons.nth(i).click();await page.waitForTimeout(400);assert.equal(await buttons.nth(i).getAttribute('aria-pressed'),'true');assert.ok((await page.locator('.swot-detail li').count())===3);}
  });
  await test('Sources dialog and keyboard close work',async()=>{
    await page.getByRole('button',{name:'Sources et références',exact:true}).click();assert.equal(await page.getByRole('dialog').count(),1);assert.ok(await page.locator('.source-list a').count()>=9);await page.keyboard.press('Escape');await page.getByRole('dialog').waitFor({state:'detached'});
  });
  await test('Presentation mode, keyboard controls and notes work',async()=>{
    await page.keyboard.press('p');assert.equal(await page.locator('.presentation').count(),1);assert.equal(await page.locator('main section:visible').count(),1);
    await page.keyboard.press('ArrowLeft');await page.waitForTimeout(100);assert.equal(await page.locator('main section[data-active="true"]').getAttribute('id'),'business-case');
    await page.keyboard.press('n');assert.match(await page.locator('.speaker-notes').innerText(),/causalité/);await page.keyboard.press('Escape');await page.getByRole('dialog').waitFor({state:'detached'});
    await page.keyboard.press('p');await page.waitForTimeout(100);assert.equal(await page.locator('.presentation').count(),0);
  });
  await test('Responsive layouts have no horizontal overflow',async()=>{
    for(const size of [{width:768,height:1024},{width:390,height:844},{width:320,height:740}]){
      await page.setViewportSize(size);await page.goto(`${origin}/?no3d`);await page.locator('.loading-screen').waitFor({state:'detached'});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      await page.screenshot({path:resolve(artifacts,`responsive-${size.width}.png`)});
    }
  });
  await test('Mobile menu and navigation work',async()=>{
    await page.getByRole('button',{name:'Ouvrir le menu'}).click();await page.locator('.mobile-menu').getByRole('button',{name:'Les chapitres',exact:true}).click();assert.ok(page.url().endsWith('#chapitres'));await page.locator('.mobile-menu').waitFor({state:'detached'});
  });
  await test('WebGL fallback remains usable',async()=>assert.equal(await page.locator('.world-fallback').count(),1));
  await test('No JavaScript or console errors',async()=>assert.deepEqual(errors,[]));
} catch(error) {
  if (!browser) blocker = `Browser validation could not start: ${error.message}`;
  console.error(error.message);process.exitCode=1;
} finally {
  await writeFile(resolve(artifacts,'verification.json'),JSON.stringify({scope:'Browser, layout and WebGL validation',status:blocker?'blocked':process.exitCode?'failed':'passed',blocker,results,errors},null,2));
  await browser?.close();await new Promise(resolve=>server.close(resolve));
}
