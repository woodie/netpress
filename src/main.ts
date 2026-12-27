import { LANGUAGES, FAMILIES, ELEMENTS, type Family, type Project } from './data.ts'
import { balancedCols, escapeHtml, githubPath, githubUrl, langColor, langLabel, langList, langMatches } from './helpers.ts'

const CLOSE_AFTER = 5000

const app = document.getElementById('app')!

function legendHtml () {
  const cols = balancedCols(LANGUAGES.length, 4)
  return LANGUAGES.map((lang, i) => {
    const endsRow = (i + 1) % cols === 0 && i !== LANGUAGES.length - 1
    return `
      <span class="legend-item" data-key="${lang.name}" role="button" tabindex="0">
        <i style="background:${lang.color};color:${lang.color}"></i>${lang.name}
      </span>${endsRow ? '<span class="legend-break"></span>' : ''}`
  }).join('')
}

function tileHtml (el: Project, family: Family, num: number) {
  return `
    <button type="button" class="element tier-${el.tier}" title="${el.name}"
      style="--card-color:${langColor(el.lang)};--fam-color:${family.color}"
      data-index="${ELEMENTS.indexOf(el)}" data-lang="${langList(el.lang).join(' ')}" data-family="${el.family}">
      <span class="num">${num}</span>
      <span class="symbol">${el.symbol}</span>
      <span class="ename">${el.name}</span>
    </button>`
}

function gridHtml () {
  let num = 0
  return FAMILIES.map((family) => {
    const items = ELEMENTS.filter((el) => el.family === family.id)
    // periodic.css picks one of --c1..--c6 by the grid's width
    const cols = [1, 2, 3, 4, 5, 6].map((k) => `--c${k}:${balancedCols(items.length, k)}`).join(';')
    return `
      <div class="family-block">
        <h3 style="color:${family.color}">${family.name}</h3>
        <div class="family-row" style="${cols}">${items.map((el) => tileHtml(el, family, ++num)).join('')}</div>
      </div>`
  }).join('')
}

function detailHtml (el: Project) {
  return `
    <div class="detail-inner">
      <div class="detail-symbol">${el.symbol}</div>
      <div class="detail-body">
        <h2>${el.name} <span class="lang">${langLabel(el.lang)}</span></h2>
        <p class="detail-blurb">${escapeHtml(el.blurb)}</p>
        <p class="detail-text">${escapeHtml(el.detail)}</p>
        <a class="detail-link" href="${githubUrl(el.repo)}" target="_blank" rel="noopener">
          github.com/${githubPath(el.repo)} &rarr;
        </a>
      </div>
    </div>`
}

app.innerHTML = `
  <div id="lang-legend" class="legend-row">${legendHtml()}</div>
  <div id="grid">${gridHtml()}</div>
  <div id="detail"></div>`

const legendItems = app.querySelectorAll<HTMLElement>('.legend-item')
const tiles = app.querySelectorAll<HTMLElement>('.element')
const drawer = document.getElementById('detail')!

function projectOf (tile: HTMLElement): Project {
  return ELEMENTS[Number(tile.dataset.index)]
}

// Hovering a language highlights its tiles; clicking keeps them highlighted for 5 seconds.
let filterTimer: number | undefined

function showFilter (key: string) {
  tiles.forEach((tile) => {
    const matches = langMatches(projectOf(tile).lang, key)
    tile.classList.toggle('filter-highlight', matches)
    tile.classList.toggle('filter-muted', !matches)
  })
}

function clearFilter () {
  tiles.forEach((tile) => tile.classList.remove('filter-highlight', 'filter-muted'))
  legendItems.forEach((item) => item.classList.remove('locked'))
}

function lockFilter (key: string) {
  clearTimeout(filterTimer)
  showFilter(key)
  legendItems.forEach((item) => item.classList.toggle('locked', item.dataset.key === key))
  filterTimer = window.setTimeout(() => {
    clearFilter()
    filterTimer = undefined
  }, CLOSE_AFTER)
}

legendItems.forEach((item) => {
  const key = item.dataset.key!
  item.addEventListener('mouseenter', () => { if (!filterTimer) showFilter(key) })
  item.addEventListener('mouseleave', () => { if (!filterTimer) clearFilter() })
  item.addEventListener('click', () => lockFilter(key))
  item.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    lockFilter(key)
  })
})

// Clicking a tile opens the drawer. It closes after 5 seconds, unless the mouse is over the tile or the drawer.
let selected: HTMLElement | undefined
let drawerTimer: number | undefined

function keepDrawerOpen () {
  clearTimeout(drawerTimer)
}

function closeDrawerSoon () {
  clearTimeout(drawerTimer)
  drawerTimer = window.setTimeout(() => drawer.classList.remove('open'), CLOSE_AFTER)
}

function fillDrawer (el: Project) {
  drawer.style.setProperty('--card-color', langColor(el.lang))
  drawer.style.setProperty('--fam-color', FAMILIES.find((family) => family.id === el.family)!.color)
  drawer.innerHTML = detailHtml(el)
}

function select (tile: HTMLElement) {
  if (selected) selected.classList.remove('active')
  selected = tile
  tile.classList.add('active')
  fillDrawer(projectOf(tile))
  drawer.classList.add('open')
  // A tap on a phone has no mouseleave, so start the timer here too
  closeDrawerSoon()
}

tiles.forEach((tile) => {
  tile.addEventListener('click', () => select(tile))
  tile.addEventListener('mouseenter', () => { if (tile === selected) keepDrawerOpen() })
  tile.addEventListener('mouseleave', () => { if (tile === selected) closeDrawerSoon() })
})
drawer.addEventListener('mouseenter', keepDrawerOpen)
drawer.addEventListener('mouseleave', closeDrawerSoon)

fillDrawer(ELEMENTS[0])
