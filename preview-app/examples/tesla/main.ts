import '@fontsource-variable/inter'
import { announceReady } from '../_shared/runtime.ts'
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!
const models = {
  s: {
    name: 'Model 3',
    line: '把日常，开向更远。',
    body: '四门运动轿车',
    mobile: new URL('./assets/model3-mobile.webp', import.meta.url).href,
    road: new URL('./assets/model3-road.webp', import.meta.url).href,
    exterior: new URL('./assets/model3-exterior.webp', import.meta.url).href,
    interior: new URL('./assets/model3-interior.webp', import.meta.url).href,
  },
  x: {
    name: 'Model Y',
    line: '更多空间，同样从容。',
    body: '中型 SUV',
    mobile: new URL('./assets/modely-mobile.webp', import.meta.url).href,
    road: new URL('./assets/modely-road.webp', import.meta.url).href,
    exterior: new URL('./assets/modely-exterior.webp', import.meta.url).href,
    interior: new URL('./assets/modely-interior.webp', import.meta.url).href,
  },
}
let model: keyof typeof models = 's'
let view: 'road' | 'exterior' | 'interior' = 'road'
const views = { road: '公路', exterior: '外观', interior: '座舱' }
function update() {
  const selected = models[model]
  $('#mobile-scene').setAttribute('srcset', selected.mobile)
  $('#scene-image').setAttribute('src', selected.road)
  $('#scene-image').setAttribute('alt', 'Tesla ' + selected.name + ' 官方公路摄影')
  $('#car-image').setAttribute('src', selected[view])
  $('#car-image').setAttribute('alt', 'Tesla ' + selected.name + ' · ' + views[view] + '官方影像')
  $('#model-name').textContent = selected.name
  $('#model-line').textContent = selected.line
  $('#view-note').textContent = selected.name + ' / ' + views[view]
  $('#body-style').textContent = selected.body
}
$('#model-select').onchange = () => {
  model = $<HTMLSelectElement>('#model-select').value as keyof typeof models
  update()
}
document.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((button) => {
  button.onclick = () => {
    view = button.dataset.view as typeof view
    document.querySelectorAll('[data-view]').forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button))
    })
    update()
  }
})
const date = $<HTMLInputElement>('#visit-date')
const today = new Date()
const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
date.min = minDate
$('#visit-form').onsubmit = (event) => {
  event.preventDefault()
  const guests = $<HTMLSelectElement>('#visit-guests').value
  if (!date.value || date.value < minDate || !guests) {
    $('#visit-result').textContent = '请选择今天或之后的意向日期及同行人数。'
    if (!date.value || date.value < minDate) date.focus()
    else $('#visit-guests').focus()
    return
  }
  $('#visit-result').textContent =
    `意向草稿：${models[model].name} / ${date.value} / ${guests} 人 / ${$<HTMLSelectElement>('#visit-topic').value}。仅本页保存，未发送预约。`
  $('#edit-visit').hidden = false
}
$('#edit-visit').onclick = () => {
  $('#visit-result').textContent = '已进入编辑，修改后请重新保存意向草稿。'
  date.focus()
}
void announceReady('tesla')
