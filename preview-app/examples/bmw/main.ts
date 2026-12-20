import '@fontsource-variable/inter'
import { announceReady } from '../_shared/runtime.ts'
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!
const models = {
  city: {
    name: 'BMW i3',
    body: 'Sedan',
    image: new URL('./assets/official-bmw-i3.webp', import.meta.url).href,
  },
  tour: {
    name: 'BMW i4',
    body: 'Gran Coupé',
    image: new URL('./assets/official-bmw-i4.webp', import.meta.url).href,
  },
  space: {
    name: 'BMW iX',
    body: 'SUV',
    image: new URL('./assets/official-bmw-ix.webp', import.meta.url).href,
  },
}
function filter() {
  const type = $<HTMLSelectElement>('#body').value
  let count = 0
  document.querySelectorAll<HTMLElement>('[data-body]').forEach((card) => {
    card.hidden = type !== 'all' && card.dataset.body !== type
    if (!card.hidden) count++
  })
  $('#model-status').textContent = count ? count + ' 款车型影像。' : '没有匹配的车型，请重置条件。'
}
function show() {
  const model = models[$<HTMLSelectElement>('#model').value as keyof typeof models]
  $('#configured-car').setAttribute('src', model.image)
  $('#configured-car').setAttribute('alt', model.name + ' 实车摄影')
  $('#configuration').textContent = model.name + ' / ' + model.body
}
$('#body').onchange = filter
$('#reset-models').onclick = () => {
  $<HTMLSelectElement>('#body').value = 'all'
  filter()
}
$('#model').onchange = show
document.querySelectorAll<HTMLAnchorElement>('[data-configure-model]').forEach(
  (link) =>
    (link.onclick = () => {
      $<HTMLSelectElement>('#model').value = link.dataset.configureModel!
      show()
    }),
)
$('#configure form').onsubmit = (e) => e.preventDefault()
void announceReady('bmw')
