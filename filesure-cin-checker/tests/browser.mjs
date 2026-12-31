// Run npm run build first. Smoke-test the production bundle on loopback only.
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { chromium } from 'playwright'
import { preview } from 'vite'

const sample = [
  '  l17110mh1973plc019786', '', 'AAA-2020', 'L17110MH1973PLC019786',
  'U74999LH2021GOI011282', 'AAA1234', 'U62011KA2020FLC123456', 'U46593JK2024PTC016378',
  'U60231TZ1978PTC000801',
  'U62011ZZ2020PTC123456', 'AAA-0000', 'AB-10000',
].join('\n')
const trust = 'Format checks don’t confirm registration. Historical codes may be missing.'
const server = await preview({ preview: { host: '127.0.0.1', port: 4173, open: false } })
const url = server.resolvedUrls.local[0]
let browser
try {
  browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : { channel: 'chrome' })
  console.log('Browser', browser.version())
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  page.setDefaultTimeout(5000)
  const errors = []
  const staticFiles = []
  let requests = 0
  let watching = false
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => { if (watching) errors.push('Unexpected console message: ' + m.type()) })
  page.on('websocket', () => errors.push('Unexpected websocket'))
  page.on('dialog', async dialog => {
    errors.push('Unexpected dialog')
    await dialog.dismiss()
  })
  page.on('request', r => {
    if (watching || !r.url().startsWith(url)) requests++
    else staticFiles.push(r.url().slice(url.length) || '/')
  })

  await page.goto(url, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  console.log('Initial local requests', staticFiles.join(', '))
  watching = true
  const input = page.locator('#identifiers')
  const check = page.getByRole('button', { name: 'Check identifiers' })
  const clear = page.getByRole('button', { name: 'Clear' })
  async function checkFormatNotice() {
    assert.equal(await page.locator('.trust p').innerText(), trust)
    assert.equal(await page.locator('.trust :is(button, a)').count(), 0)
    await layout()
  }
  const load = page.getByRole('button', { name: 'Try sample' })
  const entries = page.locator('tbody, .result-card')
  const expand = () => entries.locator('button.row-toggle[aria-expanded=false]').evaluateAll(buttons => buttons.forEach(button => button.click()))
  const filters = page.locator('.filters button')
  const select = page.getByRole('combobox', { name: 'Filter results' })
  const chooseFilter = async index => {
    if (await select.isVisible()) await select.selectOption({index})
    else await filters.nth(index).click()
  }
  const revealExport = async () => {
    const toggle = page.locator('.export-toggle[aria-expanded=false]')
    if (await toggle.isVisible()) await toggle.click()
  }
  const counts = () => page.locator('.filters strong').allTextContents()
  const countText = () => page.locator('output').innerText()
  const shot = name => page.screenshot({ path: 'test-results/' + name + '.png', fullPage: true })
  const focused = locator => locator.evaluate(el => el === document.activeElement)
  const visibleFocus = locator => locator.evaluate(el =>
    el === document.activeElement && el.matches(':focus-visible') &&
    (parseFloat(getComputedStyle(el.closest('.filter-select') ?? el).outlineWidth) >= 2 ||
      (el.id === 'identifiers' && getComputedStyle(el.closest('.editor')).boxShadow.includes('3px'))))
  const layout = async () => {
    const overflow = await page.evaluate(() => {
      const nodes = document.querySelectorAll('html, form, button, .table-wrapper, td, th, .result-card, .identifier, .trust')
      return [...nodes].filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.tagName + '.' + el.className)
    })
    assert.deepEqual(overflow, [])
  }
  const empty = async () => {
    assert.equal(await entries.count(), 0)
    assert.equal(await page.locator('.results').count(), 0)
    assert.equal(await input.inputValue(), '')
    assert.equal(await countText(), '0 identifiers')
    assert.equal(await page.getByRole('alert').count(), 0)
  }

  await empty()
  assert.equal(await page.getByLabel('Enter identifiers').count(), 1)
  // Verify keyboard order, visible focus and replay without another request.
  const pause = page.getByRole('button', {name: 'Pause skyline animation'})
  const resume = page.getByRole('button', {name: 'Resume skyline animation'})
  const replay = page.getByRole('button', {name: 'Replay skyline animation'})
  const skyline = page.locator('.skyline object')
  const skylineAnimations = () => skyline.evaluate(el => el.contentDocument.getAnimations().length)
  assert(await skylineAnimations() > 0)
  const banner = page.getByRole('banner')
  const header = [
    banner.getByRole('link', { name: 'FILESURE', exact: true }),
    banner.getByRole('button', { name: 'Free Tools' }),
    banner.getByRole('link', { name: 'What you get' }),
    banner.getByRole('link', { name: 'How it works' }),
    banner.getByRole('link', { name: 'FAQs' }),
    banner.getByRole('link', { name: 'Pricing' }),
    banner.getByRole('link', { name: 'Open FileSure' }),
  ]
  for (const control of [...header, pause, replay, load, input, clear, check]) {
    await page.keyboard.press('Tab')
    assert(await visibleFocus(control))
    if (control === pause) {
      // Seek past the entrance and verify that only the ambient details loop.
      const running = await skyline.evaluate(el => {
        const animations = el.contentDocument.getAnimations()
        for (const animation of animations) animation.currentTime = 20000
        return animations.filter(a => a.playState === 'running').map(a => a.animationName).sort()
      })
      assert.deepEqual(running, ['drift', 'fly', 'light', 'wave'])
      await page.keyboard.press('Enter')
      await resume.waitFor()
      await page.waitForFunction(() => document.querySelector('.skyline object').contentDocument
        .getAnimations().every(a => a.playState === 'paused'))
      await resume.press('Enter')
      await pause.waitFor()
    }
    if (control === replay) {
      await page.keyboard.press('Enter')
      assert(await skyline.evaluate(el => el.contentDocument.getAnimations().some(animation =>
        animation.animationName === 'sunrise' && animation.playState === 'running')))
    }
  }
  await page.keyboard.press('Enter')
  assert(await focused(input))
  assert.match(await page.getByRole('alert').innerText(), /at least one/)
  assert.equal(await input.getAttribute('aria-describedby'), 'hint input-error')
  assert.equal(await input.evaluate(el => getComputedStyle(el).outlineColor), 'rgb(134, 77, 148)')
  await page.keyboard.press('Enter')
  assert.equal(await input.inputValue(), '\n')
  assert.equal(await page.getByRole('alert').count(), 0)
  await input.fill(' \t \n\n\t')
  await check.click()
  assert(await focused(input))
  assert.equal(await page.getByRole('alert').count(), 1)
  await input.fill('\u00a0\n \t\n\u200b\n\t')
  assert.equal(await countText(), '2 identifiers')
  await check.click()
  assert.equal(await entries.count(), 2)
  await clear.click()
  assert(await focused(input))
  await empty()
  console.log('Initial, focus order, keyboard submit, blank, Unicode and clear passed')

  const dialog = page.getByRole('dialog')
  const lineInput = dialog.getByRole('textbox')
  const save = dialog.getByRole('button', {name: 'Save and recheck'})
  const editLine = line => page.getByRole('button', {name: 'Edit line ' + line, exact: true})
  for (const width of [360, 1440]) {
    await page.setViewportSize({width, height:800})
    const draft = '  aaa-1234  \n\nAAA1234\n'
    await input.fill(draft)
    assert.equal(await page.locator('.gutter').textContent(), '1\n2\n3\n4')
    assert.equal(await countText(), '2 identifiers')
    await load.click()
    await editLine(6).click()
    await lineInput.fill('AAA-9876')
    await save.click()
    assert.equal(await page.locator('#results-heading').innerText(), 'Sample results')
    assert.equal(await entries.count(), 11)
    await page.getByRole('button', {name:'Back to my list'}).click()
    assert.equal(await input.inputValue(), draft)
    assert.equal(await entries.count(), 0)
    assert(await focused(input))
    await input.fill('AAA1234')
    await check.click()
    assert.equal(await filters.count(), 0)
    assert.equal(await page.locator('.trust p').innerText(), trust)
    const issue = page.locator('.result-card .issues')
    assert(await issue.evaluate(el => el.getBoundingClientRect().bottom <= innerHeight))
    assert.match(await issue.innerText(), /Add a hyphen/)
    await layout()
    await editLine(1).click()
    assert(await focused(lineInput))
    await lineInput.fill('AAA-1234')
    await page.keyboard.press('Escape')
    assert.equal(await input.inputValue(), 'AAA1234')
    assert(await focused(editLine(1)))
    await editLine(1).click()
    for (const invalid of [' ', 'AAA-1234\nBBB-4321']) {
      await lineInput.fill(invalid)
      await save.click()
      assert(await dialog.getByRole('alert').isVisible())
      assert.equal(await input.inputValue(), 'AAA1234')
    }
    await lineInput.fill('AAA-1234')
    await lineInput.press('Enter')
    assert.equal(await input.inputValue(), 'AAA-1234')
    assert.equal(await dialog.count(), 0)
    assert.match(await entries.first().innerText(), /Valid format/)
    const llp = entries.first()
    assert.deepEqual(await llp.locator('dt').allInnerTexts(), ['Entity','Identifier type','Prefix','Serial number'])
    assert.deepEqual(await llp.locator('dd').allInnerTexts(), ['Limited Liability Partnership','LLPIN','AAA','1234'])
    assert.doesNotMatch(await llp.innerText(), /Not encoded|Not applicable/)
    assert.match(await llp.locator('.llp-note').innerText(), /MCA.*state.*year.*Listing.*company type/s)
    await checkFormatNotice()
    await llp.locator('.row-toggle').click()
    assert.equal(await llp.locator('.anatomy').count(), 1)
    await llp.locator('.row-toggle').click()
    assert.equal(await llp.locator('.anatomy').count(), 0)
    assert.equal(await llp.locator('dd').last().innerText(), '1234')
    await input.fill('AAA-0000')
    await check.click()
    assert.match(await entries.first().innerText(), /format is correct.*confirmation/)
    await page.getByRole('button', {name:'Back to input'}).click()
    assert(await focused(input))
    assert.equal(await input.inputValue(), 'AAA-0000')
    assert.equal(await entries.count(), 1)
    await clear.click()
    await load.click()
    await editLine(6).click()
    await lineInput.fill('AAA-1234')
    await save.click()
    assert.equal(await page.locator('#results-heading').innerText(), 'Sample results')
    assert.deepEqual(await counts(), ['11','9','2','3','1'])
    await page.getByRole('button', {name:'Check my own list'}).click()
    await empty()
    assert(await focused(input))
    await input.fill(['', ...Array(51).fill('AAA-1111'), 'AAA1234', ''].join('\n'))
    await check.click()
    assert(await page.locator('.pagination').evaluate(el => el.getBoundingClientRect().bottom <= innerHeight))
    await page.getByRole('button', {name:'Next'}).click()
    await editLine(53).click()
    assert.equal(await lineInput.inputValue(), 'AAA1234')
    await lineInput.fill('AAA-1111')
    await save.click()
    assert.equal(await input.inputValue(), '\n' + 'AAA-1111\n'.repeat(52))
    assert.equal(await page.locator('.range').innerText(), 'All · Showing 51–52 of 52')
    assert(await focused(editLine(53)))
    assert.deepEqual(await counts(), ['52','52','0','0','51'])
    assert.match(await entries.last().innerText(), /Duplicate of line 2/)
    await chooseFilter(4)
    await page.getByRole('button', {name:'Next'}).click()
    await editLine(53).click()
    await lineInput.fill('AAA-1112')
    await save.click()
    assert.match(await page.locator('.update').innerText(), /Line 53 updated.*no longer matches/)
    assert.equal(await page.locator('.range').innerText(), 'Duplicates · Showing 1–50 of 50')
    await input.fill(draft)
    await check.click()
    await chooseFilter(2)
    await editLine(3).click()
    await lineInput.fill('AAA-1234')
    await save.click()
    assert.equal(await input.inputValue(), '  aaa-1234  \n\nAAA-1234\n')
    assert.deepEqual(await counts(), ['2','2','0','0','1'])
    assert.equal(await entries.count(), 0)
    assert(await page.locator('.no-matches').isVisible())
    await clear.click()
    console.log(width + 'px: protected input, single results, dialog edits, filters and duplicate recount passed')
  }

  for (const [width, height] of [[320,568],[360,800],[375,812],[390,844],[430,932],
    [768,1024],[1024,768],[1366,768],[1440,900],[1920,1080]]) {
    await page.setViewportSize({width, height})
    await page.evaluate(() => window.scrollTo(0,0))
    assert(await check.evaluate(el => el.getBoundingClientRect().bottom <= innerHeight))
    await header[1].click()
    assert(await page.locator('.menu').evaluate(el => {
      const rect = el.getBoundingClientRect()
      return rect.left >= 0 && rect.right <= innerWidth && rect.bottom <= innerHeight
    }))
    await layout()
    await page.keyboard.press('Escape')
    assert(await focused(header[1]))
    assert.equal(await page.locator('.menu').count(), 0)
  }
  console.log('Menu bounds and first-screen action passed at 10 widths')

  for (const [width, height] of [[320,568], [1440,900], [1024,768], [960,900], [768,1024], [390,844], [360,800]]) {
    await page.setViewportSize({ width, height })
    await page.evaluate(() => { document.activeElement.blur(); window.scrollTo(0, 0) })
    await layout()
    assert(await check.evaluate(el => el.getBoundingClientRect().bottom <= innerHeight))
    assert.match(await page.locator('.privacy').innerText(), /Company lookup is optional/)
    assert(await page.locator('.privacy').isVisible())
    assert(await skyline.isVisible())
    assert.equal(await skyline.getAttribute('data'), '/skyline.svg')
    const toggle = page.locator('.preview-toggle')
    const strip = page.locator('.code-strip')
    assert(await strip.isVisible())
    if (width <= 920) {
      await strip.getByRole('button', { name: /^MH,/ }).click()
      assert.match(await page.locator('.preview-caption').innerText(), /State.*Maharashtra/)
      await strip.getByRole('button', { name: /^MH,/ }).press('Escape')
      assert.equal(await page.locator('#example-panel').isVisible(), false)
      await toggle.click()
    }
    assert.equal(await strip.textContent(), 'L17110MH1973PLC019786')
    assert.equal(await strip.locator('button').evaluateAll(parts =>
      new Set(parts.map(part => part.offsetTop)).size), 1)
    const statePart = strip.getByRole('button', { name: /^MH,/ })
    await statePart.hover()
    assert.match(await page.locator('.preview-caption').innerText(), /State.*7–8/)
    assert.equal(await page.locator('.preview-fields [data-active=true] dd').innerText(), 'Maharashtra')
    await statePart.click()
    await page.mouse.move(0, 0)
    assert.equal(await statePart.getAttribute('aria-pressed'), 'true')
    await statePart.press('Escape')
    assert.equal(await statePart.getAttribute('aria-pressed'), 'false')
    await page.getByRole('button', {name:'LLPIN', exact:true}).click()
    assert.equal(await strip.textContent(), 'AAA-1234')
    await layout()
    await page.getByRole('button', {name:'CIN', exact:true}).click()
    if (width <= 920) await toggle.click()
    await page.evaluate(() => window.scrollTo(0, 0))
    const guide = page.locator('#what-you-get')
    assert.equal(await guide.locator('h2').innerText(), 'Every identifier, read field by field')
    const guideToggle = guide.getByRole('button')
    if (width <= 640) {
      assert.equal(await guideToggle.getAttribute('aria-expanded'), 'false')
      await guideToggle.click()
    }
    assert.equal(await guide.locator('li:visible').count(), 6)
    await layout()
    if (width <= 640) await guideToggle.click()
    await page.evaluate(() => window.scrollTo(0, 0))
    await shot('empty-' + width)
    await load.click()
    assert.equal(await input.inputValue(), sample)
    assert.equal(await countText(), '11 identifiers')
    assert.equal(await entries.count(), 11)
    await page.locator('#results-heading:focus').waitFor()
    assert(await page.evaluate(() => document.querySelector('#results-heading').getBoundingClientRect().top >=
      document.querySelector('.site-header').getBoundingClientRect().bottom))
    assert.equal(await entries.count(), 11)
    assert.equal(await page.locator('table').count(), width >= 960 ? 1 : 0)
    assert.equal(await page.locator('.trust p').innerText(), trust)
    assert.equal(await page.getByRole('complementary').count(), 0)
    assert.equal(await page.locator('thead th[scope=col]').count(), width >= 960 ? 8 : 0)
    assert.equal(await entries.locator('.anatomy').count(), 0)
    assert.match(await entries.nth(4).innerText(), /Add a hyphen/)
    await layout()
    // Core company fields must be visible without expanding the segment strip.
    if (width < 960) {
      assert.deepEqual(await entries.first().locator('dt:visible').allInnerTexts(),
        ['Entity','Listing','State / Territory','Year','Company type'])
      assert.deepEqual(await entries.first().locator('dd:visible').allInnerTexts(),
        ['Company','Listed','Maharashtra','1973','Public limited company'])
      assert(await entries.nth(8).locator('.field-source').isVisible())
    }
    assert.match(await entries.nth(1).innerText(), /Prefix\s+AAA/)
    assert.match(await entries.nth(1).innerText(), /Serial number\s+2020/)
    assert.doesNotMatch(await entries.nth(1).innerText(), /Not encoded|Not applicable/)
    assert.equal(await entries.last().locator('dd code, .llp-values code').count(), 0)
    await shot('results-' + width)
    await expand()
    assert.equal(await entries.first().locator('dt').count(), width >= 960 ? 0 : 5)
    assert.deepEqual(await counts(), ['11','8','3','3','1'])
    assert.match(await entries.nth(8).locator('.field-source').innerText(), /Decoded from the input only/)
    assert.equal(await page.locator('#totals').textContent(), '11 checked, 8 valid, 3 invalid, 3 need review, 1 duplicate.')
    assert.match(await entries.first().innerText(), /019786/)
    assert.match(await entries.nth(3).innerText(), /Ladakh/)
    assert.match(await entries.nth(1).locator('.llp-note').innerText(), /MCA.*state.*year/s)
    assert.doesNotMatch(await entries.nth(1).innerText(), /Not encoded|Not applicable/)
    assert.match(await entries.nth(1).innerText(), /Valid format/)
    assert.match(await entries.nth(2).innerText(), /Duplicate of line 1/)
    assert.match(await entries.nth(4).innerText(), /Add a hyphen.*position 4/)
    assert.match(await entries.nth(8).innerText(), /Unrecognised code/)
    assert.match(await entries.nth(9).innerText(), /Needs review/)
    const zeroSerial = await entries.nth(9).locator('.anatomy').ariaSnapshot()
    assert.match(zeroSerial, /Serial.*Needs review/i)
    assert.doesNotMatch(zeroSerial, /error/i)
    assert.doesNotMatch(await entries.nth(1).locator('.anatomy').ariaSnapshot(), /needs review|error/i)
    assert.match(await entries.last().innerText(), /Invalid format/)
    assert.equal(await entries.last().locator('.warning').count(), 0)
    assert.match(await entries.last().innerText(), /Prefix needs 3 letters, found 2.*Serial needs 4 digits, found 5.*position 4.*position 3/)
    assert.equal(await entries.last().locator('.extra-fields span, .anatomy').count(), 0)
    assert.doesNotMatch(await entries.last().innerText(), /Serial 0000/)
    await layout()
    await shot('expanded-' + width)
    await page.keyboard.press('Tab')
    assert(await visibleFocus(page.getByRole('button', {name:'Check my own list'})))
    await page.keyboard.press('Tab')
    if (width <= 640) {
      assert(await visibleFocus(select))
      assert.equal(await page.locator('.spreadsheet').isVisible(), false)
      await select.press('ArrowDown')
    } else {
      assert(await visibleFocus(filters.first()))
      await page.keyboard.press('Tab')
      await page.keyboard.press('Space')
    }
    assert.equal(await entries.count(), 8)
    for (const [i, lines] of [[1, [1,3,4,5,7,8,9,11]], [2, [6,10,12]], [3, [7,8,11]], [4, [4]], [0, [1,3,4,5,6,7,8,9,10,11,12]]]) {
      await chooseFilter(i)
      assert.equal(await filters.nth(i).getAttribute('aria-pressed'), 'true')
      assert.deepEqual(await counts(), ['11','8','3','3','1'])
      const displayed = await page.locator('tbody th, .card-title h3').allInnerTexts()
      assert.deepEqual(displayed.map(v => Number(v.replace('Line ', ''))), lines)
    }
    await checkFormatNotice()
    await input.fill('x'.repeat(100000) + '\n<script>window.testInjected=true</script>')
    assert.equal(await entries.count(), 0)
    await check.click()
    assert.equal(await entries.count(), 2)
    assert.equal((await page.locator('.identifier').first().innerText()).length, 80)
    assert.match(await entries.first().innerText(), /100000/)
    assert.equal((await input.inputValue()).split('\n')[0].length, 100000)
    assert(await input.isEditable())
    assert.match(await entries.last().innerText(), /<script>/)
    assert.equal(await page.evaluate(() => window.testInjected), undefined)
    await layout()
    await clear.click()
    console.log(width + 'px: sample, labels, trust, filters, stale edit, long line, plain text and overflow passed')
  }

  await input.fill('U62011ZZ2099FLC000000\n\nX17A10MH1973PLC01978B\n  abc-12o4\t\nU22211PN1872PTC000006')
  await check.click()
  await expand()
  assert.deepEqual(await counts(), ['4','1','3','1','0'])
  assert.equal(await entries.first().locator('.issues li').count(), 4)
  assert.equal(await entries.first().locator('.badges span').count(), 2)
  assert.equal(await entries.nth(1).locator('.issues li').count(), 3)
  assert.equal(await entries.nth(2).locator('.identifier').textContent(), '  abc-12o4\t')
  assert.match(await entries.last().innerText(), /Pune jurisdiction/)
  await chooseFilter(3)
  assert.equal(await entries.count(), 1)
  assert.match(await entries.first().innerText(), /Invalid year and code/)
  await input.fill('AAA-1234\nAAA-2020')
  await check.click()
  await chooseFilter(2)
  assert.equal(await entries.count(), 0)
  await page.getByRole('button', { name: 'Show all results' }).click()
  assert.equal(await entries.count(), 2)
  console.log('Overlapping warnings, ordered issues, raw text, historical notes and empty filter passed')

  // Exercise the independent release fixtures on both result layouts.
  const submitLines = async (lines, expected, duplicates = 0) => {
    await input.fill(lines.join('\n'))
    assert.equal(await entries.count(), 0)
    await check.click()
    await page.locator('#results-heading:focus').waitFor()
    assert.deepEqual(await counts(), [...expected, duplicates].map(String))
    assert.equal(await entries.count(), expected[0])
    await expand()
    await layout()
  }
  const messages = index => entries.nth(index).locator('.issues li').allTextContents()
  for (const width of [360, 1440]) {
    await page.setViewportSize({width, height: 900})
    await input.fill('AAA-1234\u00a0')
    if (width <= 920) await page.locator('.preview-toggle').click()
    await page.getByRole('button', {name:'LLPIN', exact:true}).click()
    await page.getByRole('button', { name: 'Add this LLPIN to my list' }).click()
    assert.equal(await input.inputValue(), 'AAA-1234\u00a0\nAAA-1234')
    await check.click()
    assert.deepEqual(await counts(), ['2','1','1','0','0'])
    assert.match((await messages(0))[0], /non-breaking space \(U\+00A0\) at position 9/)
    await submitLines(['L01631KA2010PTC096843','U74999RJ1856PLC000649','?', 'AAA–1234', 'AAA-１２３４'], [5,2,3,1])
    assert.match((await messages(1))[0], /1856.*unusually early.*MCA/)
    assert.match((await messages(2))[0], /Received 1 character\./)
    assert.match((await messages(3))[0], /plain hyphen.*en dash/)
    assert.match((await messages(4))[0], /0–9.*full-width digit/)
    await layout()
    const help = page.getByRole('button', {name: /Why do some fields/})
    await help.focus()
    await page.keyboard.press('Enter')
    assert.equal(await help.getAttribute('aria-expanded'), 'true')
    assert.match(await page.locator('.accordion-panel:visible').innerText(), /Unavailable.*Unresolved[\s\S]*Not encoded.*Not applicable/)
    await page.keyboard.press('Space')
    assert.equal(await help.getAttribute('aria-expanded'), 'false')
    await submitLines(['  l17110mh1973plc019786', '', 'AAA-2020', 'L17110MH1973PLC019786'], [3,3,0,0], 1)
    assert.deepEqual(await page.locator('.identifier').allInnerTexts(),
      ['L17110MH1973PLC019786', 'AAA-2020', 'L17110MH1973PLC019786'])
    assert.deepEqual(await page.locator('tbody th, .card-title h3').evaluateAll(
      nodes => nodes.map(el => Number(el.textContent.replace('Line ', '')))), [1,3,4])
    assert.match(await entries.nth(1).innerText(), /Serial number\s+2020/)
    assert.doesNotMatch(await entries.nth(1).innerText(), /Not encoded|Not applicable/)
    const original = await input.inputValue()
    await load.click()
    assert.equal(await entries.count(), 11)
    assert.equal(await input.inputValue(), sample)
    await page.getByRole('button', {name:'Back to my list'}).click()
    assert.equal(await input.inputValue(), original)
    assert.equal(await entries.count(), 3)

    await submitLines(['U12345ZZ9999XYZ123456', 'X17A10MH1973PLC01978B', 'U62011ZZ2099FLC000000',
      'AAA-1234BBB-5678', 'U6201KA2020 PTC123456'], [5,0,5,1])
    const mixed = await entries.nth(2).locator('.anatomy').ariaSnapshot()
    assert.match(mixed, /State.*Error/i)
    assert.match(mixed, /Year.*Error/i)
    assert.match(mixed, /Type.*Needs review/i)
    assert.match(mixed, /Number.*Needs review/i)
    assert.match(await entries.nth(1).locator('.anatomy').ariaSnapshot(), /Industry.*Error/i)
    const domain = await entries.first().innerText()
    for (const label of ['Company','Unlisted','Industry 12345','Registration 123456','Invalid year and code','Unavailable']) {
      assert(domain.includes(label), label)
    }
    assert.equal(domain.match(/Unresolved/g)?.length, 2)
    assert.equal((await messages(0)).length, 3)
    assert.match((await messages(0)).join(' '), /ZZ at position 7.*9999 exceeds.*XYZ at position 13/)
    assert.deepEqual((await messages(1)).map(s => Number(/Position (\d+)/.exec(s)[1])), [1,4,21])
    assert.match(await entries.nth(1).innerText(), /Maharashtra\s+(Year\s+)?1973/)
    assert.equal((await messages(2)).length, 4)
    assert.match((await messages(2)).join(' '), /Error.*ZZ.*Error.*2099.*Warning.*FLC.*Warning.*all-zero/)
    assert.equal((await messages(3)).length, 1)
    assert.match((await messages(3))[0], /one identifier per line/i)
    assert.equal((await messages(4)).length, 1)
    assert.match((await messages(4))[0], /whitespace U\+0020 at position 12.*alignment/)
    assert.equal((await entries.nth(4).innerText()).match(/Unavailable/g)?.length, 4)
    await shot('diagnostics-' + width)
    await chooseFilter(1)
    assert.equal(await entries.count(), 0)
    assert.match(await page.locator('.no-matches').innerText(), /No identifiers match/)
    assert.deepEqual(await counts(), ['5','0','5','1','0'])
    await page.getByRole('button', {name: 'Show all results'}).click()
    assert.equal(await entries.count(), 5)

    await submitLines(['U85110CT2010SGC022089','U86100TS2023PTC178306','U35105OD2024PTC044956',
      'U74999LH2021GOI011282','U40109UR2001SGC025867','U40101DN2022GOI005707',
      'U46593JK2024PTC016378','L99999MH1863PLC000002','U00000WB1918PLC001406'], [9,9,0,1])
    const states = ['Chhattisgarh','Telangana','Odisha','Ladakh','Uttarakhand',
      'Dadra and Nagar Haveli and Daman and Diu','Jammu and Kashmir','Maharashtra','West Bengal']
    for (const [i,state] of states.entries()) assert((await entries.nth(i).innerText()).includes(state))
    assert.match(await entries.nth(5).innerText(), /Historical Dadra and Nagar Haveli/)
    assert.match((await messages(6))[0], /JK.*Ladakh.*registered location/)
    assert.match(await entries.nth(7).innerText(), /Registration 000002/)
    assert.match(await entries.last().innerText(), /Industry 00000/)

    const unicode = ['AA😀-12O4','AAA–1234','АAA-1234','AAA-１２３４','AAſ-1234','<script>alert(1)</script>']
    await submitLines(unicode, [6,0,6,0])
    assert.deepEqual(await page.locator('.identifier').allTextContents(), unicode)
    assert.match((await messages(0)).join(' '), /Position 3.*U\+1F600.*Position 7/)
    for (const [i,code] of ['2013','0410','FF11','017F'].entries()) {
      assert((await messages(i+1))[0].includes('U+'+code))
    }
    assert.equal(await entries.locator('script').count(), 0)
    await submitLines(['AAA-1234\u200b','AAA-1234\u00a0','AAA-1234\ufeff'], [3,0,3,0])
    for (const [i,code] of ['200B','00A0','FEFF'].entries()) assert((await messages(i))[0].includes('U+'+code))
    console.log(width + 'px: release fixtures B–E and invisible suffixes passed')
  }

  // Exercise real local downloads and stub clipboard writes to protect the user's clipboard.
  const csv = page.getByRole('button', {name: /Export CSV/})
  const copy = page.getByRole('button', {name: 'Copy cleaned column'})
  const downloadCsv = async () => {
    await revealExport()
    const [file] = await Promise.all([page.waitForEvent('download'), csv.click()])
    const data = readFileSync(await file.path(), 'utf8')
    assert(data.startsWith('\uFEFF"Line"'))
    await file.delete()
    return data.trimEnd().split('\r\n').slice(1)
  }
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {
      writeText: async text => { window.copiedColumn = text },
    }})
  })
  for (const width of [360, 1440]) {
    await page.setViewportSize({width, height: 900})
    const source = ['', ' aaa-0001 ', '', ...Array(51).fill('AAA-0001'), '=1+1', '']
    await input.fill(source.join('\n'))
    await check.click()
    assert.deepEqual(await counts(), ['53','52','1','0','51'])
    await page.getByRole('button', {name: 'Next'}).click()
    await chooseFilter(4)
    assert.equal(await page.locator('.range').innerText(), 'Duplicates · Showing 1–50 of 51')
    await page.getByRole('button', {name: 'Next'}).click()
    assert.match(await entries.first().innerText(), /Duplicate of line 2/)
    const repeats = await downloadCsv()
    assert.equal(repeats.length, 51)
    assert.match(repeats[0], /^"4","AAA-0001","AAA-0001","Valid format","No","2"/)
    assert.match(repeats.at(-1), /^"54",/)
    await copy.click()
    assert.equal(await page.evaluate(() => window.copiedColumn),
      ['', 'AAA-0001', '', ...Array(51).fill('AAA-0001'), "'=1+1", ''].join('\n'))
    await chooseFilter(0)
    const all = await downloadCsv()
    assert.equal(all.length, 53)
    assert.match(all.at(-1), /^"55","'=1\+1","'=1\+1"/)
    await chooseFilter(3)
    await revealExport()
    assert(await csv.isDisabled())
    await layout()
  }
  await page.evaluate(() => { navigator.clipboard.writeText = async () => { throw Error('denied') } })
  await copy.click()
  const fallback = page.getByLabel('Cleaned column', {exact:true})
  assert.equal(await fallback.inputValue(), await page.evaluate(() => window.copiedColumn))
  await fallback.focus()
  assert(await fallback.evaluate(el => el.selectionStart === 0 && el.selectionEnd === el.value.length))
  await clear.click()
  assert.equal(await fallback.count(), 0)
  await page.evaluate(() => { delete navigator.clipboard; delete window.copiedColumn })
  console.log('Duplicate filtering, local CSV, aligned copy and clipboard fallback passed')

  await page.setViewportSize({ width: 1440, height: 900 })
  await input.fill(Array(50).fill('AAA-1234').join('\n'))
  await check.click()
  assert.equal(await entries.count(), 50)
  assert.deepEqual(await page.locator('thead th').allTextContents(),
    ['Line','Identifier','Status','Entity','Prefix','Serial number'])
  assert.deepEqual((await entries.first().locator('td').allInnerTexts()).slice(-3), ['LLP','AAA','1234'])
  assert.equal(await page.locator('.pagination').count(), 0)
  await input.fill(Array(51).fill('AAA-1234').join('\n'))
  await check.click()
  await page.locator('#results-heading:focus').waitFor()
  await page.locator('.range').evaluate(el => {
    el.addEventListener('focus', () => { el.dataset.atFocus = el.textContent })
  })
  for (const control of [page.getByRole('button', {name:'Back to input'}), ...await filters.all(), ...await page.locator('.spreadsheet-actions button').all(), page.getByRole('button', {name:'Next'})]) {
    await page.keyboard.press('Tab')
    assert(await visibleFocus(control))
  }
  await page.keyboard.press('Enter')
  assert.equal(await page.locator('.range').getAttribute('data-at-focus'), 'All · Showing 51–51 of 51')
  assert.equal(await entries.count(), 1)
  assert.equal(await entries.first().locator('th').innerText(), '51')
  await chooseFilter(1)
  assert.equal(await page.locator('.range').innerText(), 'Valid · Showing 1–50 of 51')
  assert.equal(await entries.first().locator('th').innerText(), '1')
  await input.fill(['', ...Array(50).fill('aaa-0001'), 'AB-10000'].join('\n'))
  await check.click()
  assert.equal(await entries.count(), 50)
  assert.equal(await entries.first().locator('th').innerText(), '2')
  const next = page.getByRole('button', { name: 'Next' })
  const previous = page.getByRole('button', { name: 'Previous' })
  assert(await previous.isDisabled())
  await next.focus()
  await page.keyboard.press('Enter')
  assert.equal(await entries.count(), 1)
  assert.equal(await entries.first().locator('th').innerText(), '52')
  assert(await next.isDisabled())
  assert(await focused(page.locator('.range')))
  await chooseFilter(1)
  assert.equal(await entries.count(), 50)
  assert.equal(await next.count(), 0)
  await chooseFilter(0)
  await next.click()
  await previous.click()
  assert.equal(await entries.count(), 50)
  await next.click()
  await input.fill('AAA-1234')
  assert.equal(await entries.count(), 0)
  assert.equal(await next.count(), 0)
  console.log('Duplicates, source lines, 50/51, keyboard paging, filter reset and final-page edit passed')

  // Dispatch a plain-text paste without touching the operating system clipboard.
  const paste = value => input.evaluate((el, value) => {
    const clipboardData = new DataTransfer()
    clipboardData.setData('text/plain', value)
    el.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true }))
  }, value)
  const large = Array(10000).fill('L17110MH1973PLC019786').join('\n')
  await clear.click()
  await paste('AAA-1000\n'.repeat(550))
  assert.equal(await countText(), '550 identifiers')
  await page.keyboard.press('ControlOrMeta+a')
  await page.keyboard.press('Backspace')
  assert.equal(await input.inputValue(), '')
  assert.equal(await countText(), '0 identifiers')
  await check.click()
  assert.equal(await entries.count(), 0)
  assert.equal(await input.inputValue(), '')
  assert(await focused(input))
  console.log('Large paste followed by select-all and deletion cleared the submitted value')
  await input.fill('before\nreplace\nafter')
  await input.evaluate(el => el.setSelectionRange(7, 14))
  await paste(large.slice(0, 5500).replaceAll('\n', '\r\n'))
  assert.equal(await input.inputValue(), 'before\n' + large.slice(0, 5500) + '\nafter')
  for (const [name, data, invalid] of [
    ['valid', large, 0],
    ['malformed', Array(10000).fill('X17A10MH1973PLC01978B').join('\n'), 10000],
  ]) {
    const times = []
    for (let trial = 0; trial <= 3; trial++) {
      await clear.click()
      await empty()
      assert(await focused(input))
      await paste(data)
      assert.equal(await countText(), '10,000 identifiers')
      await input.evaluate(el => { el.scrollTop = el.scrollHeight })
      await page.waitForFunction(() => document.querySelector('.gutter').textContent.endsWith('10000'))
      assert((await page.locator('.gutter').textContent()).split('\n').length < 20)
      // Include the results commit, focus transfer, first layout and a subsequent
      // frame with the summary and first row in the viewport. Exclude paste time.
      const ms = await check.evaluate(button => new Promise((resolve, reject) => {
        const start = performance.now()
        button.click()
        let settled = false
        function measure() {
          const onScreen = el => el && el.getBoundingClientRect().top >= 0 &&
            el.getBoundingClientRect().bottom <= innerHeight && el.checkVisibility()
          const ready = document.querySelectorAll('tbody').length === 50 &&
            document.querySelector('.filters strong')?.textContent === '10,000' &&
            onScreen(document.querySelector('.filters')) && onScreen(document.querySelector('tbody'))
          if (ready && settled) return resolve(performance.now() - start)
          if (performance.now() - start > 5000) return reject(Error('Results did not settle'))
          settled = ready
          requestAnimationFrame(measure)
        }
        requestAnimationFrame(measure)
      }))
      if (trial > 0) times.push(Number(ms.toFixed(1)))
      assert.deepEqual(await counts(), invalid ? ['10,000','0','10,000','0','9,999'] : ['10,000','10,000','0','0','9,999'])
      assert.equal(await page.locator('#totals').textContent(), invalid
        ? '10,000 checked, 0 valid, 10,000 invalid, 0 need review, 9,999 duplicates.'
        : '10,000 checked, 10,000 valid, 0 invalid, 0 need review, 9,999 duplicates.')
      assert.equal(await entries.count(), 50)
      assert.equal(await page.locator('.pagination span').innerText(), 'Page 1 of 200')
      assert.equal(await entries.locator('.issues li').count(), invalid ? 150 : 0)
      await page.getByRole('button', { name: 'Last page' }).click()
      assert.equal(await entries.last().locator('th').innerText(), '10000')
      assert.equal(await entries.count(), 50)
      assert.equal(await entries.locator('.issues li').count(), invalid ? 150 : 0)
    }
    console.log('10,000 ' + name + ' CINs: Check to settled first page in ms', times)
    assert(Math.max(...times) < 2000)
    // Untimed traversal catches any missing rows or mismatched issues on interior pages.
    await page.getByRole('button', { name: 'First page' }).click()
    const visited = await next.evaluate(async (button, errorCount) => {
      let line = 0
      for (let page = 1; page <= 200; page++) {
        await new Promise(resolve => requestAnimationFrame(resolve))
        const rows = document.querySelectorAll('tbody')
        if (rows.length !== 50) throw Error('Unexpected row count on page ' + page)
        for (const row of rows) {
          if (Number(row.querySelector('th').textContent) !== ++line ||
              row.querySelectorAll('.issues .error').length !== errorCount) {
            throw Error('Incorrect row or issue count at line ' + line)
          }
        }
        if (page < 200) button.click()
      }
      return line
    }, invalid ? 3 : 0)
    assert.equal(visited, 10000)
    console.log(name + ': all 200 pages verified in order')
  }
  await page.setViewportSize({width: 360, height: 800})
  await layout()
  await page.getByRole('button', { name: 'First page' }).click()
  assert.equal(await entries.first().locator('h3').innerText(), 'Line 1')
  const storage = () => page.evaluate(async () => [
    localStorage.length, sessionStorage.length, (await indexedDB.databases()).length,
    (await caches.keys()).length, (await navigator.serviceWorker.getRegistrations()).length,
    document.cookie.length,
  ])
  assert.deepEqual(await storage(), [0,0,0,0,0,0])
  assert.equal(page.url(), url)
  console.log('Unexpected or post-load requests:', requests)
  assert.equal(requests, 0)
  assert.deepEqual(errors, [])
  watching = false
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload({ waitUntil: 'networkidle' })
  await empty()
  await page.locator('.preview-toggle').click()
  await page.locator('.switch button:last-child').click()
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
  assert.equal(await skylineAnimations(), 0)
  assert.equal(await replay.isVisible(), false)
  assert.equal(await pause.isVisible(), false)
  assert.deepEqual(await storage(), [0,0,0,0,0,0])
  assert.deepEqual(errors, [])
  console.log('No action requests, console output, page errors, URL changes or browser storage. Reload empty.')

  // On a short phone the example starts below the fold. Check the sequence
  // on first scroll and again after opening the matching field list.
  const phone = await browser.newPage({
    isMobile: true, hasTouch: true, viewport: { width: 320, height: 568 }, reducedMotion: 'no-preference',
  })
  phone.setDefaultTimeout(5000)
  await phone.goto(url, {waitUntil:'networkidle'})
  const strip = phone.locator('.code-strip')
  assert(await strip.evaluate(el => el.getBoundingClientRect().top > innerHeight))
  assert.equal(await strip.evaluate(el => el.getAnimations({subtree: true}).length), 0)
  assert.deepEqual(await phone.locator('.skyline object').evaluate(el =>
    el.contentDocument.getAnimations().map(a => a.animationName).sort()),
  ['arrive', 'arrive', 'arrive', 'drift', 'fly', 'light', 'sunrise', 'wave'])
  await phone.locator('.skyline-toggle').tap()
  await phone.getByRole('button', {name:'Resume skyline animation'}).tap()
  await strip.scrollIntoViewIfNeeded()
  await phone.waitForFunction(() => document.querySelector('.code-strip').getAnimations({subtree:true})
    .filter(a => a.animationName === 'decode').length === 6)
  await phone.locator('.preview-toggle').tap()
  await phone.waitForFunction(() => document.querySelector('.preview').getAnimations({subtree:true})
    .filter(a => ['pair', 'trace'].includes(a.animationName)).length === 12)
  await strip.getByRole('button', {name:/^MH,/}).tap()
  assert.equal(await phone.locator('.preview-fields [data-active=true] dd').innerText(), 'Maharashtra')
  await phone.locator('.stats').scrollIntoViewIfNeeded()
  await phone.locator('.stats.in-view').waitFor()
  assert.equal(await phone.locator('.stats li:visible').count(), 3)
  await phone.locator('.steps').scrollIntoViewIfNeeded()
  await phone.locator('.steps li.in-view').first().waitFor()
  assert.equal(await phone.locator('.steps li').first().evaluate(el =>
    getComputedStyle(el, '::after').animationName), 'connect-down')
  await phone.emulateMedia({ reducedMotion: 'reduce' })
  await phone.waitForFunction(() => document.getAnimations().length === 0 &&
    document.querySelector('.skyline object').contentDocument.getAnimations().length === 0)
  await phone.close()
  console.log('Phone touch, skyline, example timing, benefits, step connectors and reduced motion passed')

  // Never use a real API credential or government quota in the regression suite.
  const lookup = await browser.newPage({viewport:{width:320,height:568}, isMobile:true, hasTouch:true})
  lookup.setDefaultTimeout(5000)
  const cin = 'L17110MH1973PLC019786'
  const sent = []
  await lookup.route('**/api/company', async route => {
    const request = route.request()
    assert.equal(request.url(), url + 'api/company')
    assert.equal(request.method(), 'POST')
    sent.push(request.postDataJSON())
    if (sent.length === 1) return route.fulfill({status:429,json:{error:'busy'}})
    if (sent.length === 3) return route.fulfill({status:404,json:{error:'not_found'}})
    return route.fulfill({json:{
      company: { cin, name:'Example Company', roc:'RoC Test', registeredOn:'1973-01-02',
        address:'Long address '.repeat(50), authorisedCapital:'500000.00' },
      updated:'2026-10-13',
    }})
  })
  await lookup.goto(url, {waitUntil:'networkidle'})
  const originalList = '  ' + cin.toLowerCase() + '\nAAA-1234\ninvalid'
  await lookup.fill('#identifiers',originalList)
  await lookup.tap('.checker .primary')
  const details = lookup.locator('.company-lookup')
  assert.equal(await details.count(), 1)
  await details.tap()
  const popup = lookup.locator('.company-dialog')
  assert.match(await popup.innerText(), /Only this CIN/)
  assert.equal(await popup.getByRole('link').count(), 1)
  assert.match(await popup.getByRole('link').innerText(), /MCA Company Master Data/)
  assert.equal(sent.length, 0)
  await popup.getByRole('button', {name:'Look up company'}).tap()
  await popup.getByRole('button', {name:'Try again'}).tap()
  await popup.locator('h3').waitFor()
  assert.match(await popup.innerText(), /Example Company.*RoC Test.*₹5,00,000/s)
  assert.equal(await popup.locator('.actions').count(), 0)
  assert(await popup.evaluate(el=>el.scrollWidth <= el.clientWidth))
  await lookup.keyboard.press('Escape')
  await popup.waitFor({state:'detached'})
  await lookup.setViewportSize({width:1366,height:800})
  await details.click()
  await popup.getByRole('button',{name:'Look up company'}).click()
  await popup.getByText(/No exact match/).waitFor()
  await popup.getByRole('button',{name:'Close company details'}).click()
  assert.deepEqual(sent,[{cin},{cin},{cin}])
  assert.equal(await lookup.inputValue('#identifiers'),originalList)
  await lookup.close()
  console.log('Company lookup consent, exact CIN, retry, detail layout and no match passed')
} finally {
  await browser?.close()
  await server.close()
}
