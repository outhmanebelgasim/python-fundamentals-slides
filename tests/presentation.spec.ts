import {test,expect,type Page} from '@playwright/test'
import {mkdir,writeFile} from 'node:fs/promises'
test.beforeEach(async({page})=>{await page.route('**/*',route=>['localhost','127.0.0.1'].includes(new URL(route.request().url()).hostname)?route.continue():route.abort())})
const active=(p:Page)=>p.locator('.slidev-page').filter({visible:true}).last()
async function go(p:Page,n:number){await p.goto(`/${n}?clicks=99`);await expect(active(p).locator('.slidev-layout')).toBeVisible();await p.waitForTimeout(400)}
async function edit(p:Page,code:string){const editor=active(p).locator('.cm-content');await editor.click();await p.keyboard.press('ControlOrMeta+A');await p.keyboard.insertText(code)}
async function run(p:Page){await active(p).getByRole('button',{name:'▶ Run',exact:true}).click()}
const consoleText=(p:Page)=>active(p).locator('.console')
test('real Python: output, errors, reset, cancellation, timeout and restart',async({page})=>{
 await go(page,5);await run(page);await expect(consoleText(page)).toContainText('Hello, World!',{timeout:60000})
 await edit(page,'print("shortcut works")');await page.keyboard.press('ControlOrMeta+Enter');await expect(consoleText(page)).toContainText('shortcut works')
 await edit(page,'import sys\nprint(sum([2, 3, 7]))\nprint("warning", file=sys.stderr)');await run(page);await expect(consoleText(page)).toContainText('12');await expect(consoleText(page)).toContainText('warning')
 await edit(page,'print("missing quote)');await run(page);await expect(consoleText(page)).toContainText('SyntaxError');await expect(consoleText(page)).toContainText('Check quotes')
 await edit(page,'secret_value = 123');await run(page);await expect(active(page).locator('.status')).toHaveText('done');await edit(page,'print(secret_value)');await run(page);await expect(consoleText(page)).toContainText('NameError')
 await edit(page,'print(1 / 0)');await run(page);await expect(consoleText(page)).toContainText('ZeroDivisionError')
 await edit(page,'while True:\n    pass');await run(page);await active(page).getByRole('button',{name:'■ Stop',exact:true}).click();await expect(consoleText(page)).toContainText('Execution stopped')
 await edit(page,'print(6 * 7)');await run(page);await expect(consoleText(page)).toContainText('42',{timeout:60000})
 await edit(page,'while True:\n    pass');await run(page);await expect(consoleText(page)).toContainText('timed out',{timeout:15000})
 await active(page).getByRole('button',{name:'Reset',exact:true}).click();await expect(active(page).locator('.cm-content')).toContainText('Hello, World!')
 await run(page);await expect(consoleText(page)).toContainText('Hello, World!',{timeout:60000})
 await active(page).getByRole('button',{name:'Clear console'}).click();await expect(consoleText(page)).not.toContainText('Hello, World!')
})
test('interactive input and predefined fallback run real Python',async({page})=>{
 await go(page,18);await run(page);await expect(active(page).getByRole('textbox',{name:'Python input'})).toBeVisible({timeout:60000})
 await active(page).getByRole('textbox',{name:'Python input'}).fill('7');await active(page).getByRole('button',{name:'Send input'}).click()
 await expect(active(page).getByRole('textbox',{name:'Python input'})).toHaveValue('');await active(page).getByRole('textbox',{name:'Python input'}).fill('5');await active(page).getByRole('button',{name:'Send input'}).click();await expect(consoleText(page)).toContainText('Result: 12.0')
 await active(page).getByText('Input settings · interactive or predefined lines').click();await active(page).getByRole('checkbox').uncheck();await active(page).getByRole('textbox',{name:'Predefined input lines'}).fill('3\n4');await run(page);await expect(consoleText(page)).toContainText('Result: 7.0')
})
test('challenge evaluates executed code; hints and solution stay opt-in',async({page})=>{
 await go(page,9);await expect(active(page).locator('.solution')).toHaveCount(0);await run(page);await expect(active(page).getByRole('status').last()).toContainText('Not yet',{timeout:60000})
 await edit(page,'name = "Sam"\nage = 21\nprint(name)\nprint(age)');await run(page);await expect(active(page).getByRole('status').last()).toContainText('matches')
 await active(page).getByRole('button',{name:'Show a hint'}).click();await expect(active(page).locator('.hint')).toBeVisible();await active(page).getByRole('button',{name:'Reveal solution'}).click();await expect(active(page).locator('.solution')).toBeVisible()
})
test('offline production slides: capture all 43, check assets, bounds and browser errors',async({page})=>{
 test.setTimeout(300000);await mkdir('output/playwright/slides',{recursive:true});const errors:string[]=[];const overflow:unknown[]=[]
 page.on('pageerror',e=>errors.push(e.message));await page.route('**/*',route=>{const u=new URL(route.request().url());return ['localhost','127.0.0.1'].includes(u.hostname)?route.continue():route.abort()})
 for(let n=1;n<=43;n++){
  await go(page,n);await page.waitForTimeout(600);const slide=active(page);await expect(slide.locator('h1')).toHaveCount(1)
  expect(await slide.locator('img').evaluateAll(imgs=>imgs.every(i=>(i as HTMLImageElement).complete&&(i as HTMLImageElement).naturalWidth>0))).toBe(true)
  const bad=await slide.locator('.prose,.media,.figure,.playground,.scene-controls').evaluateAll(els=>els.filter(el=>{const r=el.getBoundingClientRect();const slide=el.closest('.slidev-layout')!.getBoundingClientRect();return r.bottom>slide.bottom-40*(slide.width/980)||r.right>slide.right+1}).map(el=>el.className))
  if(bad.length)overflow.push({slide:n,elements:bad})
  await slide.screenshot({path:`output/playwright/slides/${String(n).padStart(2,'0')}.png`})
 }
 await writeFile('output/playwright/visual-report.json',JSON.stringify({errors,overflow},null,2));expect(errors).toEqual([]);expect(overflow).toEqual([])
})
test('3D controls change deterministic state and loops stop',async({page})=>{
 await go(page,20);await active(page).getByRole('slider').fill('16');await expect(active(page).locator('figcaption')).toContainText('False')
 await go(page,23);await active(page).getByRole('button',{name:'Next step',exact:true}).click();await expect(active(page).locator('figcaption')).toContainText('Iteration 2');await active(page).getByRole('button',{name:'Play',exact:true}).click();await expect(active(page).locator('figcaption')).toContainText('No iterations remain',{timeout:10000})
})
test('quiz accepts live answers and computes final score',async({page})=>{
 await go(page,38);await run(page)
 for(const answer of ['5','0']){await expect(active(page).getByRole('textbox',{name:'Python input'})).toBeVisible({timeout:60000});await active(page).getByRole('textbox',{name:'Python input'}).fill(answer);await active(page).getByRole('button',{name:'Send input'}).click();if(answer==='5')await expect(consoleText(page)).toContainText('Correct!')}
 await expect(consoleText(page)).toContainText('Final score: 2 of 2')
})
test('input falls back automatically when isolation headers are absent',async({page})=>{
 await page.route('**/*',async route=>{if(route.request().resourceType()!=='document')return route.continue();const response=await route.fetch();const headers=response.headers();delete headers['cross-origin-opener-policy'];delete headers['cross-origin-embedder-policy'];await route.fulfill({response,headers})})
 await go(page,18);expect(await page.evaluate(()=>crossOriginIsolated)).toBe(false);await run(page);await expect(consoleText(page)).toContainText('Result: 12.0',{timeout:60000});await expect(active(page).getByRole('textbox',{name:'Python input'})).toHaveCount(0)
})
test('keyboard navigation remains usable after stopping an active script',async({page})=>{
 await go(page,5);await edit(page,'while True:\n    pass');await run(page);await expect(active(page).locator('.status')).toHaveText('running',{timeout:60000});await page.locator('.slidev-slide-container').click({position:{x:20,y:20}});await page.keyboard.press('ArrowRight');await expect(page).toHaveURL(/\/6/)
})
