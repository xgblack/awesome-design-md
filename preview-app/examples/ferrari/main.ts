import '@fontsource-variable/inter'
import { announceReady } from '../_shared/runtime.ts'
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!
const images = {
  rosso: new URL('./assets/official-ferrari-296.webp', import.meta.url).href,
  bianco: new URL('./assets/official-roma.webp', import.meta.url).href,
  graphite: new URL('./assets/official-488.webp', import.meta.url).href,
}
const paintNames: Record<string, [string, string]> = {
  rosso: ['296 GTB', '紧凑的车身比例，清晰的空气动力轮廓。'],
  bianco: ['Roma', '长车头与连贯的肩线，描绘 Grand Touring 的姿态。'],
  graphite: ['488 Spider', '中置跑车的低位座舱与宽阔后肩。'],
}
document.querySelectorAll<HTMLButtonElement>('[data-paint]').forEach(
  (b) =>
    (b.onclick = () => {
      const k = b.dataset.paint! as keyof typeof images
      $('#paint-car').setAttribute('src', images[k])
      $('#paint-car').setAttribute('alt', paintNames[k][0] + ' 车型实车摄影')
      $('#paint-note').textContent = paintNames[k].join(' / ')
      document
        .querySelectorAll('[data-paint]')
        .forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
    }),
)
const cars = [
  {
    name: '296 GTB',
    series: 'sport',
    year: '2026',
    color: 'rosso',
    desc: '短车头 / 双门 / 中置跑车的轮廓',
  },
  {
    name: 'Roma',
    series: 'gt',
    year: '2024',
    color: 'bianco',
    desc: '双门旅行 / 宽肩线 / 流畅车身线条',
  },
  {
    name: '488 Spider',
    series: 'sport',
    year: '2022',
    color: 'graphite',
    desc: '中置双门 / 导流开口 / 低位座舱',
  },
]
function render() {
  const series = $<HTMLSelectElement>('#series').value,
    year = $<HTMLSelectElement>('#year').value,
    items = cars.filter(
      (c) => (series === 'all' || series === c.series) && (year === 'all' || year === c.year),
    )
  $('#cars').replaceChildren(
    ...items.map((c) => {
      const a = document.createElement('article')
      a.innerHTML = `<img alt="${c.name} 实车摄影"><span>EDITION ${cars.indexOf(c) + 1} / PHOTO ARCHIVE</span><h3>${c.name}</h3><p>${c.desc}</p>`
      a.querySelector('img')!.src = images[c.color as keyof typeof images]
      return a
    }),
  )
  $('#result-count').textContent = `${items.length} 份车型影像档案`
  $('#empty').hidden = items.length > 0
}
$('#series').onchange = render
$('#year').onchange = render
$('#reset').onclick = () => {
  $<HTMLSelectElement>('#series').value = 'all'
  $<HTMLSelectElement>('#year').value = 'all'
  render()
}
render()

void announceReady('ferrari')
