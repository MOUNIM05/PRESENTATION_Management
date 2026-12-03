/* Component integration checks for environments that cannot start a browser.
 * These verify React behavior; they do not claim visual or WebGL validation. */
const { JSDOM } = require('jsdom');
const ts = require('typescript');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'artifacts', 'dom-build');
const errors = [];
const results = [];
const originalError = console.error;

function compile(directory) {
  for (const entry of fs.readdirSync(directory, {withFileTypes:true})) {
    const full = path.join(directory,entry.name);
    if(entry.isDirectory()){compile(full);continue;}
    if(!/\.tsx?$/.test(entry.name))continue;
    let source=fs.readFileSync(full,'utf8');
    source=source.replace(/(from\s*|import\s*\()(['"])(\.[^'"]+)\2/g,(_match,before,quote,name)=>`${before}${quote}${name}.cjs${quote}`);
    const compiled=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}}).outputText;
    const destination=path.join(output,path.relative(path.join(root,'src'),full).replace(/\.tsx?$/,'.cjs'));
    fs.mkdirSync(path.dirname(destination),{recursive:true});fs.writeFileSync(destination,compiled);
  }
}
compile(path.join(root,'src'));
const dom = new JSDOM('<!doctype html><html lang="fr"><body><div id="root"></div></body></html>',{url:'http://localhost/?no3d',pretendToBeVisual:true});
const w=dom.window;
for(const key of ['window','document','navigator','Window','Document','HTMLElement','Element','SVGElement','Node','MutationObserver','HTMLInputElement','Event','CustomEvent','KeyboardEvent','MouseEvent']) {
  Object.defineProperty(global,key,{value:key==='window'?w:key==='document'?w.document:w[key],configurable:true,writable:true});
}
global.location=w.location;global.history=w.history;
global.requestAnimationFrame=w.requestAnimationFrame.bind(w);global.cancelAnimationFrame=w.cancelAnimationFrame.bind(w);global.getComputedStyle=w.getComputedStyle.bind(w);
w.matchMedia=query=>({matches:query.includes('prefers-reduced-motion'),media:query,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}});
global.matchMedia=w.matchMedia;
class ResizeObserverStub {observe(){}unobserve(){}disconnect(){}}
global.ResizeObserver=w.ResizeObserver=ResizeObserverStub;
let scroll=0;
Object.defineProperty(w,'scrollY',{get:()=>scroll});Object.defineProperty(w,'pageYOffset',{get:()=>scroll});
Object.defineProperty(w.document.documentElement,'scrollHeight',{get:()=>12000});Object.defineProperty(w.document.body,'scrollHeight',{get:()=>12000});
w.scrollTo=(x,y)=>{scroll=typeof x==='object'?(x.top||0):(y||0);w.dispatchEvent(new w.Event('scroll'));};
w.HTMLElement.prototype.scrollTo=function(){this.scrollTop=0;};
w.HTMLElement.prototype.scrollIntoView=function(){const section=this.closest('.scene');if(section){scroll=Array.from(w.document.querySelectorAll('main>.scene')).indexOf(section)*1000;w.dispatchEvent(new w.Event('scroll'));}};
w.HTMLElement.prototype.getBoundingClientRect=function(){const section=this.closest('.scene');const index=section?Array.from(w.document.querySelectorAll('main>.scene')).indexOf(section):0;const top=index*1000-scroll;return{top,bottom:top+1000,left:0,right:1440,width:1440,height:1000,x:0,y:top,toJSON(){}};};
console.error=(...args)=>{errors.push(args.map(String).join(' '));originalError(...args);};
const React=require('react');
const ReactDOM=require('react-dom/client');
const App=require(path.join(output,'App.cjs')).default;
const reactRoot=ReactDOM.createRoot(w.document.getElementById('root'));
const wait=(ms=450)=>new Promise(resolve=>setTimeout(resolve,ms));
const query=selector=>{const el=w.document.querySelector(selector);assert.ok(el,`Missing element ${selector}`);return el;};
async function click(selector){query(selector).click();await wait();}
function press(key,target=w){target.dispatchEvent(new w.KeyboardEvent('keydown',{key,bubbles:true}));}
async function test(name,fn){try{await fn();results.push({name,status:'passed'});console.log(`PASS ${name}`);}catch(error){results.push({name,status:'failed',error:error.message});throw error;}}

(async()=>{
  try {
    reactRoot.render(React.createElement(App));
    for(let i=0;i<100;i++){await wait(100);if(w.document.querySelector('.world-fallback')&&!w.document.querySelector('.loading-screen'))break;}
    await test('Twelve scenes and five chapter destinations render',()=>{assert.equal(w.document.querySelectorAll('main>section').length,12);assert.equal(w.document.querySelectorAll('.chapter-row').length,5);assert.match(w.document.body.textContent,/constante évolution/);});
    await test('WebGL fallback and loader complete',()=>{assert.equal(w.document.querySelectorAll('.world-fallback').length,1);assert.equal(w.document.querySelectorAll('.loading-screen').length,0);});
    await test('Lightweight mode does not load the Three.js scene module',()=>assert.equal(require.cache[path.join(output,'components','World.cjs')],undefined));
    await test('Chapter selection updates the destination',async()=>{await click('.chapter-row');assert.equal(w.location.hash,'#culture');});
    await test('All twelve scene controls navigate to existing destinations',async()=>{const sections=Array.from(w.document.querySelectorAll('main>section'));const controls=Array.from(w.document.querySelectorAll('.scene-rail button'));assert.equal(controls.length,12);for(let i=0;i<12;i++){controls[i].click();await wait(35);assert.equal(w.location.hash,'#'+sections[i].id);}});
    await test('Six timeline milestones reveal their stories',async()=>{for(const button of w.document.querySelectorAll('.timeline button')){button.click();await wait();assert.equal(query('.timeline-big-year').textContent,button.textContent);assert.equal(button.getAttribute('aria-selected'),'true');}});
    await test('Timeline keyboard navigation retains control',async()=>{const first=query('.timeline button');first.click();await wait();press('ArrowRight',first);await wait();assert.equal(query('.timeline button[aria-selected="true"]').textContent,'1985');});
    await test('Three leadership profiles change portrait and narrative',async()=>{for(const button of w.document.querySelectorAll('.leader-selector button')){button.click();await wait(650);assert.equal(query('.portrait-caption h3').textContent,button.querySelector('span').textContent);}});
    await test('Six product panels reveal management analysis',async()=>{for(const button of w.document.querySelectorAll('.product-selector button')){button.click();await wait();assert.equal(button.getAttribute('aria-pressed'),'true');assert.match(query('.product-management').textContent,/Enjeu/);assert.ok(query('.business-model').textContent.length>10);}});
    await test('Three cloud layers switch details',async()=>{const titles=new Set();for(const button of w.document.querySelectorAll('.cloud-layer-tabs button')){button.click();await wait();assert.equal(button.getAttribute('aria-pressed'),'true');titles.add(query('.cloud-layer-detail h3').textContent);}assert.equal(titles.size,3);});
    await test('Four organization nodes reveal distinct management roles',async()=>{const titles=new Set();for(const button of w.document.querySelectorAll('.org-diagram button')){button.click();await wait();assert.equal(button.getAttribute('aria-pressed'),'true');titles.add(query('.org-detail h3').textContent);}assert.equal(titles.size,4);});
    await test('Before and after slider controls the comparison',async()=>{const input=query('.comparison-range');const setter=Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype,'value').set;setter.call(input,'75');input.dispatchEvent(new w.Event('input',{bubbles:true}));input.dispatchEvent(new w.Event('change',{bubbles:true}));await wait();assert.match(query('.comparison-after').style.clipPath,/75%/);});
    await test('Four SWOT quadrants reveal different diagnoses',async()=>{const titles=new Set();for(const button of w.document.querySelectorAll('.swot-grid button')){button.click();await wait();assert.equal(button.getAttribute('aria-pressed'),'true');assert.equal(w.document.querySelectorAll('.swot-detail li').length,3);titles.add(query('.swot-detail h3').textContent);}assert.equal(titles.size,4);});
    await test('Future horizons switch accessible accordion content',async()=>{const titles=new Set();for(const button of w.document.querySelectorAll('.horizon-selector button')){if(button.getAttribute('aria-expanded')!=='true'){button.click();await wait();}assert.equal(button.getAttribute('aria-expanded'),'true');assert.equal(w.document.querySelectorAll('.horizon-panel').length,1);titles.add(query('.horizon-detail h3').textContent);}assert.equal(titles.size,3);});
    await test('Active perspective can be collapsed and reopened',async()=>{const button=query('.horizon-item.active button');button.click();await wait();assert.equal(button.getAttribute('aria-expanded'),'false');assert.equal(w.document.querySelectorAll('.horizon-panel').length,0);button.click();await wait();assert.equal(button.getAttribute('aria-expanded'),'true');assert.ok(query('.horizon-detail h3'));});
    await test('Sources modal contains fifteen valid source URLs',async()=>{await click('button[aria-label="Sources et références"]');assert.equal(w.document.querySelectorAll('[role="dialog"]').length,1);assert.equal(w.document.querySelectorAll('.source-list a').length,15);for(const link of w.document.querySelectorAll('.source-list a'))assert.equal(new URL(link.href).protocol,'https:');press('Escape');await wait();assert.equal(w.document.querySelectorAll('[role="dialog"]').length,0);});
    await test('Presentation mode exposes only the active scene',async()=>{await click('.presentation-toggle');assert.ok(query('.presentation'));assert.equal(w.document.querySelectorAll('main>section[aria-hidden="true"]').length,11);assert.equal(w.document.querySelectorAll('main>section[data-active="true"]').length,1);});
    await test('Presentation keyboard navigation and boundaries work',async()=>{press('Home');await wait();assert.equal(query('main>section[data-active="true"]').id,'accueil');assert.equal(query('button[aria-label="Scène précédente"]').disabled,true);press('ArrowRight');await wait();assert.equal(query('main>section[data-active="true"]').id,'introduction');press('End');await wait();assert.equal(query('main>section[data-active="true"]').id,'conclusion');assert.equal(query('button[aria-label="Scène suivante"]').disabled,true);});
    await test('Speaker notes follow the active presentation scene',async()=>{press('n');await wait();assert.match(query('.speaker-notes').textContent,/transférabilité/);query('.notes-navigation button').click();await wait();assert.match(query('.notes-title').textContent,/Construire la suite/);press('Escape');await wait();assert.equal(w.document.querySelectorAll('[role="dialog"]').length,0);});
    await test('Questions and answers opens from the conclusion',async()=>{press('End');await wait();query('.finale-actions .primary-button').click();await wait();assert.equal(w.document.querySelectorAll('.discussion-questions p').length,3);press('Escape');await wait();});
    await test('Presentation mode exits and restores all scenes',async()=>{press('p');await wait();assert.equal(w.document.querySelectorAll('.presentation').length,0);assert.equal(w.document.querySelectorAll('main>section[aria-hidden="true"]').length,0);});
    await test('Mobile menu exposes navigation and dismisses',async()=>{await click('.mobile-menu-button');assert.equal(query('.mobile-menu-button').getAttribute('aria-expanded'),'true');query('.mobile-menu>button').click();await wait();assert.equal(w.document.querySelectorAll('.mobile-menu').length,0);assert.equal(w.location.hash,'#accueil');});
    await test('Mobile menu keeps keyboard focus within its controls',async()=>{await click('.mobile-menu-button');const buttons=w.document.querySelectorAll('.mobile-menu button');assert.equal(w.document.activeElement,buttons[0]);buttons[buttons.length-1].focus();press('Tab',buttons[buttons.length-1]);assert.equal(w.document.activeElement,query('.mobile-menu-button'));press('Tab',query('.mobile-menu-button'));assert.equal(w.document.activeElement,buttons[0]);press('Escape');await wait();assert.equal(w.document.querySelectorAll('.mobile-menu').length,0);});
    await test('Unavailable audio is handled without throwing',async()=>{await click('.sound-toggle');assert.match(query('.sound-toggle').textContent,/INDISPONIBLE/);});
    await test('No React or component console errors',()=>assert.deepEqual(errors,[]));
  }catch(error){originalError(error.stack);process.exitCode=1;}
  finally{reactRoot.unmount();require('gsap/ScrollTrigger').ScrollTrigger.disable();require('gsap').gsap.ticker.sleep();dom.window.close();console.error=originalError;fs.writeFileSync(path.join(root,'artifacts','component-verification.json'),JSON.stringify({scope:'Component integration only; no browser layout or GPU verification',results,errors},null,2));}
})();
