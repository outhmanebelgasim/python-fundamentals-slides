import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { expect, test, type Page } from '@playwright/test'

const artifactDirectory = process.env.PRESENTATION_ARTIFACT_DIR ?? 'output/playwright'

test.beforeEach(async ({ page }) => {
  await mkdir(artifactDirectory, { recursive: true })
  await page.route('**/*', (route) => {
    const hostname = new URL(route.request().url()).hostname
    return ['localhost', '127.0.0.1'].includes(hostname)
      ? route.continue()
      : route.abort()
  })
})

function activeSlide(page: Page) {
  return page.locator('.slidev-page').filter({ visible: true }).last()
}

async function goToSlide(page: Page, number: number): Promise<void> {
  await page.goto(`/${number}?clicks=99`)
  await expect(activeSlide(page).locator('.slidev-layout')).toBeVisible()
  await page.waitForTimeout(400)
}

async function editCode(page: Page, code: string): Promise<void> {
  const editor = activeSlide(page).locator('.cm-content')
  await editor.click()
  await page.keyboard.press('ControlOrMeta+A')
  await page.keyboard.insertText(code)
}

async function runCode(page: Page): Promise<void> {
  await activeSlide(page).getByRole('button', { name: 'Exécuter', exact: true }).click()
}

function terminalOutput(page: Page) {
  return activeSlide(page).locator('.console')
}

test('la couverture affiche les quatre logos sans débordement', async ({ page }) => {
  await goToSlide(page, 1)

  const cover = activeSlide(page)
  const institutionalLogos = cover.locator('.cover-identity img')
  await expect(institutionalLogos).toHaveCount(3)
  await expect(institutionalLogos.nth(0)).toHaveAttribute('alt', /École Normale Supérieure/)
  await expect(institutionalLogos.nth(1)).toHaveAttribute('alt', /Club IA/)
  await expect(institutionalLogos.nth(2)).toHaveAttribute('alt', /ETeams/)

  const pythonLogo = cover.locator('.cover-python-logo')
  await expect(pythonLogo).toHaveAttribute('alt', /Python/)

  const coverBounds = await cover.locator('.slidev-layout').boundingBox()
  const titleBounds = await cover.locator('h1').boundingBox()
  const pythonBounds = await pythonLogo.boundingBox()
  const fitModes = await cover.locator('.cover-brand, .cover-python-logo').evaluateAll((logos) =>
    logos.map((logo) => getComputedStyle(logo).objectFit),
  )

  expect(coverBounds).not.toBeNull()
  expect(titleBounds).not.toBeNull()
  expect(pythonBounds).not.toBeNull()
  expect(pythonBounds!.x).toBeGreaterThan(titleBounds!.x + titleBounds!.width)
  expect(pythonBounds!.y).toBeGreaterThanOrEqual(coverBounds!.y)
  expect(pythonBounds!.x + pythonBounds!.width).toBeLessThanOrEqual(
    coverBounds!.x + coverBounds!.width,
  )
  expect(fitModes).toEqual(['contain', 'contain', 'contain', 'contain'])

  await cover.screenshot({ path: path.join(artifactDirectory, 'cover.png') })
})

test('les extraits Python utilisent le thème terminal lisible', async ({ page }) => {
  await goToSlide(page, 7)

  const codeBlock = activeSlide(page).locator('.prose pre.shiki').first()
  await expect(codeBlock).toBeVisible()

  const appearance = await codeBlock.evaluate((element) => ({
    background: getComputedStyle(element).backgroundColor,
    header: getComputedStyle(element, '::before').content,
  }))

  expect(appearance.background).toBe('rgb(17, 29, 48)')
  expect(appearance.header).toBe('"PYTHON"')
})

test('Python réel : sortie, erreurs, réinitialisation, arrêt et délai', async ({ page }) => {
  await goToSlide(page, 5)
  await runCode(page)
  await expect(terminalOutput(page)).toContainText('Bonjour, monde !', { timeout: 60_000 })

  await editCode(page, 'print("raccourci actif")')
  await page.keyboard.press('ControlOrMeta+Enter')
  await expect(terminalOutput(page)).toContainText('raccourci actif')

  await editCode(page, 'import sys\nprint(sum([2, 3, 7]))\nprint("alerte", file=sys.stderr)')
  await runCode(page)
  await expect(terminalOutput(page)).toContainText('12')
  await expect(terminalOutput(page)).toContainText('alerte')

  await editCode(page, 'print("guillemet absent)')
  await runCode(page)
  await expect(terminalOutput(page)).toContainText('SyntaxError')
  await expect(terminalOutput(page)).toContainText('Vérifiez les guillemets')

  await editCode(page, 'secret_value = 123')
  await runCode(page)
  await expect(activeSlide(page).locator('.status')).toHaveText('Terminé')
  await editCode(page, 'print(secret_value)')
  await runCode(page)
  await expect(terminalOutput(page)).toContainText('NameError')

  await editCode(page, 'print(1 / 0)')
  await runCode(page)
  await expect(terminalOutput(page)).toContainText('ZeroDivisionError')

  await editCode(page, 'while True:\n    pass')
  await runCode(page)
  await activeSlide(page).getByRole('button', { name: 'Arrêter', exact: true }).click()
  await expect(terminalOutput(page)).toContainText('Exécution arrêtée')

  await editCode(page, 'print(6 * 7)')
  await runCode(page)
  await expect(terminalOutput(page)).toContainText('42', { timeout: 60_000 })

  await editCode(page, 'while True:\n    pass')
  await runCode(page)
  await expect(terminalOutput(page)).toContainText('Délai dépassé', { timeout: 15_000 })

  await activeSlide(page).getByRole('button', { name: 'Réinitialiser', exact: true }).click()
  await expect(activeSlide(page).locator('.cm-content')).toContainText('Bonjour, monde !')
  await runCode(page)
  await expect(terminalOutput(page)).toContainText('Bonjour, monde !', { timeout: 60_000 })
  await activeSlide(page).getByRole('button', { name: 'Effacer' }).click()
  await expect(terminalOutput(page)).not.toContainText('Bonjour, monde !')
})

test('la saisie interactive et le repli exécutent du vrai Python', async ({ page }) => {
  await goToSlide(page, 18)
  await runCode(page)
  await expect(activeSlide(page).locator('.input-dialog')).toContainText('Premier nombre :', {
    timeout: 60_000,
  })
  await expect(
    activeSlide(page).getByRole('textbox', { name: 'Réponse pour Python' }),
  ).toBeVisible({ timeout: 60_000 })

  await activeSlide(page).getByRole('textbox', { name: 'Réponse pour Python' }).fill('7')
  await activeSlide(page).getByRole('button', { name: 'Valider' }).click()
  await expect(
    activeSlide(page).getByRole('textbox', { name: 'Réponse pour Python' }),
  ).toHaveValue('')
  await activeSlide(page).getByRole('textbox', { name: 'Réponse pour Python' }).fill('5')
  await activeSlide(page).getByRole('button', { name: 'Valider' }).click()
  await expect(terminalOutput(page)).toContainText('Résultat : 12.0')

  await activeSlide(page).getByText('Entrées du programme').click()
  await activeSlide(page).getByRole('checkbox').uncheck()
  await activeSlide(page).getByRole('textbox', { name: 'Réponses prédéfinies' }).fill('3\n4')
  await activeSlide(page).getByRole('button', { name: 'Appliquer les entrées' }).click()
  await runCode(page)
  await expect(terminalOutput(page)).toContainText('Résultat : 7.0')
})

test('les défis valident le code exécuté et révèlent les aides à la demande', async ({ page }) => {
  await goToSlide(page, 9)
  await expect(activeSlide(page).locator('.solution')).toHaveCount(0)
  await runCode(page)
  await expect(activeSlide(page).getByRole('status').last()).toContainText('Pas encore', {
    timeout: 60_000,
  })

  await editCode(page, 'prenom = "Sam"\nage = 21\nprint(prenom)\nprint(age)')
  await runCode(page)
  await expect(activeSlide(page).getByRole('status').last()).toContainText('correspond')

  await activeSlide(page).getByRole('button', { name: 'Un indice' }).click()
  await expect(activeSlide(page).locator('.hint')).toBeVisible()
  await activeSlide(page).getByRole('button', { name: 'Voir la solution' }).click()
  await expect(activeSlide(page).locator('.solution')).toBeVisible()
})

test('les 43 diapositives chargent hors ligne sans erreur ni débordement', async ({ page }) => {
  test.setTimeout(300_000)
  await mkdir(path.join(artifactDirectory, 'slides'), { recursive: true })

  const errors: string[] = []
  const overflow: Array<{ slide: number; elements: string[] }> = []
  page.on('pageerror', (error) => errors.push(error.message))

  for (let number = 1; number <= 43; number += 1) {
    await goToSlide(page, number)
    await page.waitForTimeout(850)

    const slide = activeSlide(page)
    await expect(slide.locator('h1')).toHaveCount(1)

    const footer = slide.locator('.slide-footer')
    await expect(footer).toBeVisible()
    await expect(footer.locator('.footer-logos img')).toHaveCount(3)
    await expect(footer.locator('.footer-institution')).toHaveText(
      'UNIVERSITÉ CADI AYYAD·ENS MARRAKECH·CLUB IA·ETEAMS CLUB',
    )
    await expect(footer.locator('.footer-pagination')).toHaveText(
      `${String(number).padStart(2, '0')} / 43`,
    )
    await expect(footer.locator('.footer-logos img').nth(2)).toHaveAttribute(
      'src',
      '/images/club_eteams.jpeg',
    )

    const footerLayout = await footer.evaluate((element) => {
      const bounds = element.getBoundingClientRect()
      const slideBounds = element.closest('.slidev-layout')!.getBoundingClientRect()
      const logos = element.querySelector('.footer-logos')!.getBoundingClientRect()
      const institution = element.querySelector('.footer-institution')!.getBoundingClientRect()
      const pagination = element.querySelector('.footer-pagination')!.getBoundingClientRect()
      const images = Array.from(element.querySelectorAll('.footer-logos img'))

      return {
        insideSlide:
          bounds.left >= slideBounds.left &&
          bounds.right <= slideBounds.right &&
          bounds.top >= slideBounds.top &&
          bounds.bottom <= slideBounds.bottom,
        aligned: logos.right <= institution.left && institution.right <= pagination.left,
        logosPreserveRatio: images.every((image) => {
          const imageBounds = image.getBoundingClientRect()
          return (
            getComputedStyle(image).objectFit === 'contain' &&
            imageBounds.width > 0 &&
            imageBounds.height > 0
          )
        }),
      }
    })

    expect(footerLayout).toEqual({
      insideSlide: true,
      aligned: true,
      logosPreserveRatio: true,
    })

    const imagesLoaded = await slide.locator('img').evaluateAll((images) =>
      images.every((image) => {
        const element = image as HTMLImageElement
        return element.complete && element.naturalWidth > 0
      }),
    )
    expect(imagesLoaded).toBe(true)
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')

    const text = await slide.innerText()
    expect(text).not.toMatch(
      /FROM ZERO|From Zero|Your first|Next step|Run the code|Sample output|Show a hint|CHAPTER/,
    )

    const overflowingElements = await slide
      .locator('.prose, .media, .figure, .playground, .scene-controls, .animated-title, .teaching-diagram')
      .evaluateAll((elements) =>
        elements
          .filter((element) => {
            const elementBounds = element.getBoundingClientRect()
            const slideBounds = element.closest('.slidev-layout')!.getBoundingClientRect()
            const scale = slideBounds.width / 980

            return (
              elementBounds.bottom > slideBounds.bottom - 40 * scale ||
              elementBounds.right > slideBounds.right + 1
            )
          })
          .map((element) => element.className.toString()),
      )

    if (overflowingElements.length) overflow.push({ slide: number, elements: overflowingElements })

    await slide.screenshot({
      path: path.join(artifactDirectory, 'slides', `${String(number).padStart(2, '0')}.png`),
    })
  }

  await writeFile(
    path.join(artifactDirectory, 'visual-report.json'),
    JSON.stringify({ errors, overflow }, null, 2),
  )

  expect(errors).toEqual([])
  expect(overflow).toEqual([])
})

test('les commandes des schémas changent leur état de façon déterministe', async ({ page }) => {
  await goToSlide(page, 20)
  await activeSlide(page).getByRole('slider').fill('16')
  await activeSlide(page).getByRole('button', { name: 'Étape suivante', exact: true }).click()
  await expect(activeSlide(page).locator('.condition-code')).toContainText('age = 16')
  await expect(activeSlide(page).locator('figcaption')).toContainText('False')
  await activeSlide(page).screenshot({ path: path.join(artifactDirectory, 'condition-fausse.png') })

  await goToSlide(page, 23)
  await activeSlide(page).getByRole('button', { name: 'Étape suivante', exact: true }).click()
  await expect(activeSlide(page).locator('figcaption')).toContainText('Tour 2')
  await activeSlide(page).getByRole('button', { name: 'Lire l’animation', exact: true }).click()
  await expect(activeSlide(page).locator('figcaption')).toContainText('la boucle se termine', {
    timeout: 10_000,
  })
})

test('le quiz accepte les réponses et calcule le score final', async ({ page }) => {
  await goToSlide(page, 38)
  await runCode(page)

  for (const answer of ['5', '0']) {
    const input = activeSlide(page).getByRole('textbox', { name: 'Réponse pour Python' })
    await expect(input).toBeVisible({ timeout: 60_000 })
    await input.fill(answer)
    await activeSlide(page).getByRole('button', { name: 'Valider' }).click()

    if (answer === '5') await expect(terminalOutput(page)).toContainText('Bonne réponse !')
  }

  await expect(terminalOutput(page)).toContainText('Score final : 2 sur 2')
})

test('la saisie utilise les réponses prévues sans en-têtes d’isolation', async ({ page }) => {
  await page.route('**/*', async (route) => {
    if (route.request().resourceType() !== 'document') return route.continue()

    const response = await route.fetch()
    const headers = response.headers()
    delete headers['cross-origin-opener-policy']
    delete headers['cross-origin-embedder-policy']
    await route.fulfill({ response, headers })
  })

  await goToSlide(page, 18)
  expect(await page.evaluate(() => crossOriginIsolated)).toBe(false)
  await runCode(page)
  await expect(terminalOutput(page)).toContainText('Résultat : 12.0', { timeout: 60_000 })
  await expect(
    activeSlide(page).getByRole('textbox', { name: 'Réponse pour Python' }),
  ).toHaveCount(0)
})

test('la navigation clavier reste active après l’arrêt d’un programme', async ({ page }) => {
  await goToSlide(page, 5)
  await editCode(page, 'while True:\n    pass')
  await runCode(page)
  await expect(activeSlide(page).locator('.status')).toHaveText('Exécution', { timeout: 60_000 })
  await page.locator('.slidev-slide-container').click({ position: { x: 20, y: 20 } })
  await page.keyboard.press('ArrowRight')
  await expect(page).toHaveURL(/\/6/)
})

test('les schémas SVG restent nets et leurs contrôles fonctionnent', async ({ page }) => {
  await goToSlide(page, 8)
  await expect(activeSlide(page).locator('canvas')).toHaveCount(0)

  for (let step = 0; step < 3; step += 1) {
    await activeSlide(page).getByRole('button', { name: 'Étape suivante', exact: true }).click()
  }

  await expect(activeSlide(page).locator('figcaption')).toContainText('autre valeur')
  await expect(activeSlide(page).locator('.value-label')).toHaveText('21')
  await activeSlide(page).screenshot({ path: path.join(artifactDirectory, 'reaffectation.png') })

  await goToSlide(page, 11)
  await page.waitForTimeout(600)
  const typePositions = await activeSlide(page).locator('.type-node').evaluateAll((nodes) =>
    nodes.map((node) => node.getBoundingClientRect().x),
  )
  expect(typePositions.every((x, index) => !index || x > typePositions[index - 1] + 20)).toBe(true)

  await goToSlide(page, 27)
  await expect(activeSlide(page).locator('canvas')).toHaveCount(0)
  await activeSlide(page).getByRole('button', { name: 'Ajouter', exact: true }).click()
  await expect(activeSlide(page).locator('.teaching-diagram')).toContainText('mangue')
  await activeSlide(page).getByRole('button', { name: 'Modifier [0]', exact: true }).click()
  await expect(activeSlide(page).locator('.teaching-diagram')).toContainText('poire')
  await page.waitForTimeout(400)

  const cellPositions = await activeSlide(page)
    .locator('.teaching-diagram .node')
    .evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().x))
  expect(cellPositions.every((x, index) => !index || x > cellPositions[index - 1] + 20)).toBe(true)
})

test('la scène de chapitre adapte la résolution du canvas à sa taille', async ({ page }) => {
  await goToSlide(page, 6)

  const canvas = activeSlide(page).locator('canvas')
  await expect(canvas).toBeVisible()

  const size = await canvas.evaluate((element) => {
    const canvasElement = element as HTMLCanvasElement
    return {
      pixels: canvasElement.width,
      width: canvasElement.getBoundingClientRect().width,
      ratio: Math.min(devicePixelRatio, 2),
    }
  })

  expect(Math.abs(size.pixels - size.width * size.ratio)).toBeLessThan(4)
})
