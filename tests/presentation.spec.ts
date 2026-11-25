import {test,expect,type Page} from '@playwright/test'
import {mkdir,writeFile} from 'node:fs/promises'
test.beforeEach(async({page})=>{await page.route('**/*',route=>['localhost','127.0.0.1'].includes(new URL(route.request().url()).hostname)?route.continue():route.abort())})
const active=(p:Page)=>p.locator('.slidev-page').filter({visible:true}).last()
async function go(p:Page,n:number){await p.goto(`/${n}?clicks=99`);await expect(active(p).locator('.slidev-layout')).toBeVisible();await p.waitForTimeout(400)}
async function edit(p:Page,code:string){const editor=active(p).locator('.cm-content');await editor.click();await p.keyboard.press('ControlOrMeta+A');await p.keyboard.insertText(code)}
async function run(p:Page){await active(p).getByRole('button',{name:'Exécuter',exact:true}).click()}
const consoleText=(p:Page)=>active(p).locator('.console')
test('real Python: output, errors, reset, cancellation, timeout and restart',async({page})=>{
 await go(page,5);await run(page);await expect(consoleText(page)).toContainText('Bonjour, monde !',{timeout:60000})
 await edit(page,'print("shortcut works")');await page.keyboard.press('ControlOrMeta+Enter');await expect(consoleText(page)).toContainText('shortcut works')
 await edit(page,'import sys\nprint(sum([2, 3, 7]))\nprint("warning", file=sys.stderr)');await run(page);await expect(consoleText(page)).toContainText('12');await expect(consoleText(page)).toContainText('warning')
 await edit(page,'print("missing quote)');await run(page);await expect(consoleText(page)).toContainText('SyntaxError');await expect(consoleText(page)).toContainText('Vérifiez les guillemets')
 await edit(page,'secret_value = 123');await run(page);await expect(active(page).locator('.status')).toHaveText('Terminé');await edit(page,'print(secret_value)');await run(page);await expect(consoleText(page)).toContainText('NameError')
 await edit(page,'print(1 / 0)');await run(page);await expect(consoleText(page)).toContainText('ZeroDivisionError')
 await edit(page,'while True:\n    pass');await run(page);await active(page).getByRole('button',{name:'Arrêter',exact:true}).click();await expect(consoleText(page)).toContainText('Exécution arrêtée')
 await edit(page,'print(6 * 7)');await run(page);await expect(consoleText(page)).toContainText('42',{timeout:60000})
 await edit(page,'while True:\n    pass');await run(page);await expect(consoleText(page)).toContainText('Délai dépassé',{timeout:15000})
 await active(page).getByRole('button',{name:'Réinitialiser',exact:true}).click();await expect(active(page).locator('.cm-content')).toContainText('Bonjour, monde !')
 await run(page);await expect(consoleText(page)).toContainText('Bonjour, monde !',{timeout:60000})
 await active(page).getByRole('button',{name:'Effacer'}).click();await expect(consoleText(page)).not.toContainText('Bonjour, monde !')
})
test('interactive input and predefined fallback run real Python',async({page})=>{
 await go(page,18);await run(page);await expect(active(page).locator('.input-dialog')).toContainText('Premier nombre :',{timeout:60000});await expect(active(page).getByRole('textbox',{name:'Réponse pour Python'})).toBeVisible({timeout:60000})
 await active(page).getByRole('textbox',{name:'Réponse pour Python'}).fill('7');await active(page).getByRole('button',{name:'Valider'}).click()
 await expect(active(page).getByRole('textbox',{name:'Réponse pour Python'})).toHaveValue('');await active(page).getByRole('textbox',{name:'Réponse pour Python'}).fill('5');await active(page).getByRole('button',{name:'Valider'}).click();await expect(consoleText(page)).toContainText('Résultat : 12.0')
 await active(page).getByText('Entrées du programme').click();await active(page).getByRole('checkbox').uncheck();await active(page).getByRole('textbox',{name:'Réponses prédéfinies'}).fill('3\n4');await active(page).getByRole('button',{name:'Appliquer les entrées'}).click();await run(page);await expect(consoleText(page)).toContainText('Résultat : 7.0')
})
test('challenge evaluates executed code; hints and solution stay opt-in',async({page})=>{
 await go(page,9);await expect(active(page).locator('.solution')).toHaveCount(0);await run(page);await expect(active(page).getByRole('status').last()).toContainText('Pas encore',{timeout:60000})
 await edit(page,'prenom = "Sam"\nage = 21\nprint(prenom)\nprint(age)');await run(page);await expect(active(page).getByRole('status').last()).toContainText('correspond')
 await active(page).getByRole('button',{name:'Un indice'}).click();await expect(active(page).locator('.hint')).toBeVisible();await active(page).getByRole('button',{name:'Voir la solution'}).click();await expect(active(page).locator('.solution')).toBeVisible()
})
test('offline production slides: capture all 43, check assets, bounds and browser errors',async({page})=>{
 test.setTimeout(300000);await mkdir('output/playwright/slides',{recursive:true});const errors:string[]=[];const overflow:unknown[]=[]
 page.on('pageerror',e=>errors.push(e.message));await page.route('**/*',route=>{const u=new URL(route.request().url());return ['localhost','127.0.0.1'].includes(u.hostname)?route.continue():route.abort()})
 for(let n=1;n<=43;n++){
  await go(page,n);await page.waitForTimeout(850);const slide=active(page);await expect(slide.locator('h1')).toHaveCount(1)
  expect(await slide.locator('img').evaluateAll(imgs=>imgs.every(i=>(i as HTMLImageElement).complete&&(i as HTMLImageElement).naturalWidth>0))).toBe(true)
  await expect(page.locator('html')).toHaveAttribute('lang','fr')
  const text=await slide.innerText();expect(text).not.toMatch(/FROM ZERO|From Zero|Your first|Next step|Run the code|Sample output|Show a hint|CHAPTER/)
  const bad=await slide.locator('.prose,.media,.figure,.playground,.scene-controls,.animated-title,.teaching-diagram').evaluateAll(els=>els.filter(el=>{const r=el.getBoundingClientRect();const slide=el.closest('.slidev-layout')!.getBoundingClientRect();return r.bottom>slide.bottom-40*(slide.width/980)||r.right>slide.right+1}).map(el=>el.className))
  if(bad.length)overflow.push({slide:n,elements:bad})
  await slide.screenshot({path:`output/playwright/slides/${String(n).padStart(2,'0')}.png`})
 }
 await writeFile('output/playwright/visual-report.json',JSON.stringify({errors,overflow},null,2));expect(errors).toEqual([]);expect(overflow).toEqual([])
})
test('vector controls change deterministic state and loops stop',async({page})=>{
 await go(page,20);await active(page).getByRole('slider').fill('16');await active(page).getByRole('button',{name:'Étape suivante',exact:true}).click();await expect(active(page).locator('.condition-code')).toContainText('age = 16');await expect(active(page).locator('figcaption')).toContainText('False');await active(page).getByRole('button',{name:'Étape suivante',exact:true}).click();await active(page).screenshot({path:'output/playwright/condition-fausse.png'})
 await go(page,23);await active(page).getByRole('button',{name:'Étape suivante',exact:true}).click();await expect(active(page).locator('figcaption')).toContainText('Tour 2');await active(page).getByRole('button',{name:'Lire l’animation',exact:true}).click();await expect(active(page).locator('figcaption')).toContainText('la boucle se termine',{timeout:10000})
})
test('quiz accepts live answers and computes final score',async({page})=>{
 await go(page,38);await run(page)
 for(const answer of ['5','0']){await expect(active(page).getByRole('textbox',{name:'Réponse pour Python'})).toBeVisible({timeout:60000});await active(page).getByRole('textbox',{name:'Réponse pour Python'}).fill(answer);await active(page).getByRole('button',{name:'Valider'}).click();if(answer==='5')await expect(consoleText(page)).toContainText('Bonne réponse !')}
 await expect(consoleText(page)).toContainText('Score final : 2 sur 2')
})
test('input falls back automatically when isolation headers are absent',async({page})=>{
 await page.route('**/*',async route=>{if(route.request().resourceType()!=='document')return route.continue();const response=await route.fetch();const headers=response.headers();delete headers['cross-origin-opener-policy'];delete headers['cross-origin-embedder-policy'];await route.fulfill({response,headers})})
 await go(page,18);expect(await page.evaluate(()=>crossOriginIsolated)).toBe(false);await run(page);await expect(consoleText(page)).toContainText('Résultat : 12.0',{timeout:60000});await expect(active(page).getByRole('textbox',{name:'Réponse pour Python'})).toHaveCount(0)
})
test('keyboard navigation remains usable after stopping an active script',async({page})=>{
 await go(page,5);await edit(page,'while True:\n    pass');await run(page);await expect(active(page).locator('.status')).toHaveText('Exécution',{timeout:60000});await page.locator('.slidev-slide-container').click({position:{x:20,y:20}});await page.keyboard.press('ArrowRight');await expect(page).toHaveURL(/\/6/)
})
test('schémas nets : SVG uniquement, réaffectation et parcours de liste',async({page})=>{
 await go(page,8);await expect(active(page).locator('canvas')).toHaveCount(0)
 for(let i=0;i<3;i++)await active(page).getByRole('button',{name:'Étape suivante',exact:true}).click()
 await expect(active(page).locator('figcaption')).toContainText('autre valeur');await expect(active(page).locator('.value-label')).toHaveText('21');await active(page).screenshot({path:'output/playwright/reaffectation.png'})
 await go(page,11);await page.waitForTimeout(600);const types=await active(page).locator('.type-node').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().x));expect(types.every((x,i)=>!i||x>types[i-1]+20)).toBe(true)
 await go(page,27);await expect(active(page).locator('canvas')).toHaveCount(0);await active(page).getByRole('button',{name:'Ajouter',exact:true}).click();await expect(active(page).locator('.teaching-diagram')).toContainText('mangue');await active(page).getByRole('button',{name:'Modifier [0]',exact:true}).click();await expect(active(page).locator('.teaching-diagram')).toContainText('poire');await page.waitForTimeout(400);const cells=await active(page).locator('.teaching-diagram .node').evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().x));expect(cells.every((x,i)=>!i||x>cells[i-1]+20)).toBe(true)
})
test('chapitre : canvas dimensionné pour sa taille projetée',async({page})=>{
 await go(page,6);const canvas=active(page).locator('canvas');await expect(canvas).toBeVisible()
 const size=await canvas.evaluate(c=>({pixels:(c as HTMLCanvasElement).width,width:c.getBoundingClientRect().width,dpr:Math.min(devicePixelRatio,2)}))
 expect(Math.abs(size.pixels-size.width*size.dpr)).toBeLessThan(4)
})
