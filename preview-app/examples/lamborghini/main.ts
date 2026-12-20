import '@fontsource-variable/inter'
import '@fontsource/saira-condensed/700.css'
import { announceReady } from '../_shared/runtime.ts'
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!
const gallery = {
  titan: {
    src: new URL('./assets/official-hero.webp', import.meta.url).href,
    name: 'Exterior',
    copy: '从极低的车身，到鲜明的 Y 形灯组。',
  },
  obsidian: {
    src: new URL('./assets/official-interior.webp', import.meta.url).href,
    name: 'Cockpit',
    copy: '驾驶者、乘客与数字界面，各有自己的位置。',
  },
  white: {
    src: new URL('./assets/official-exterior.webp', import.meta.url).href,
    name: 'Detail',
    copy: '从车尾线条，观察机械结构与雕塑表面的相遇。',
  },
}
const keys = Object.keys(gallery) as (keyof typeof gallery)[]
let selected: keyof typeof gallery = 'titan'
function show(key: keyof typeof gallery) {
  selected = key
  const item = gallery[key]
  for (const id of ['#rift-image', '#finish-image']) {
    $(id).setAttribute('src', item.src)
    $(id).setAttribute('alt', 'Lamborghini Revuelto / ' + item.name + ' 官方摄影')
  }
  $('#finish-note').textContent = item.name.toUpperCase() + ' / ' + item.copy
  $('#gallery-status').textContent = '0' + (keys.indexOf(key) + 1) + ' / 03 · ' + item.name
  document.querySelectorAll<HTMLButtonElement>('[data-finish]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.finish === key))
  })
}
$('#gallery-next').onclick = () => show(keys[(keys.indexOf(selected) + 1) % keys.length])
document.querySelectorAll<HTMLButtonElement>('[data-finish]').forEach((button) => {
  button.onclick = () => show(button.dataset.finish as keyof typeof gallery)
})
const menu = $<HTMLDialogElement>('#menu')
$('#menu-open').onclick = () => menu.showModal()
$('#menu-close').onclick = () => menu.close()
menu.querySelectorAll('a').forEach((a) => (a.onclick = () => menu.close()))
void announceReady('lamborghini')
