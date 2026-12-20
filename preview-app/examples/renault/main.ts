import '@fontsource-variable/inter'
import '@fontsource-variable/manrope'
import { announceReady } from '../_shared/runtime.ts'
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!
const views = {
  family: {
    name: '前侧视角',
    src: new URL('./assets/official-yellow.webp', import.meta.url).href,
    description: '方正轮廓与明亮色彩。',
  },
  studio: {
    name: '车尾视角',
    src: new URL('./assets/official-white.webp', import.meta.url).href,
    description: '从尾灯到车顶，延续鲜明个性。',
  },
  cargo: {
    name: '正面视角',
    src: new URL('./assets/official-blue.webp', import.meta.url).href,
    description: '一眼可辨的 Renault 5 表情。',
  },
}
type View = keyof typeof views
const keys = Object.keys(views) as View[]
let selected: View = 'family'
function select(key: View) {
  selected = key
  const view = views[key]
  $('#config-image').setAttribute('src', view.src)
  $('#config-image').setAttribute('alt', 'Renault 5 E-Tech 官方' + view.name + '摄影')
  $('#config-caption').textContent = view.name + ' / Renault 5 E-Tech'
  $('#summary').textContent = view.description
  document
    .querySelectorAll<HTMLInputElement>('input[name=view]')
    .forEach((input) => (input.checked = input.value === key))
}
document
  .querySelectorAll<HTMLInputElement>('input[name=view]')
  .forEach((input) => (input.onchange = () => select(input.value as View)))
$('#view-next').onclick = () => select(keys[(keys.indexOf(selected) + 1) % keys.length])
function render() {
  const filter = $<HTMLSelectElement>('#use-case').value
  const visible = keys.filter((key) => filter === 'all' || filter === key)
  $('#range-cards').replaceChildren(
    ...visible.map((key) => {
      const view = views[key],
        article = document.createElement('article')
      const image = document.createElement('img'),
        title = document.createElement('h3'),
        paragraph = document.createElement('p'),
        button = document.createElement('button')
      image.src = view.src
      image.alt = 'Renault 5 官方' + view.name + '摄影'
      title.textContent = view.name
      paragraph.textContent = view.description
      button.textContent = '探索这个视角 ↗'
      button.onclick = () => {
        select(key)
        $('#configure').scrollIntoView({ behavior: 'smooth' })
      }
      article.append(image, title, paragraph, button)
      return article
    }),
  )
  $('#range-status').textContent = visible.length + ' 个官方产品视角。'
}
$('#use-case').onchange = render
render()
void announceReady('renault')
