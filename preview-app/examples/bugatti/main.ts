import '@fontsource-variable/inter'
import { announceReady } from '../_shared/runtime.ts'
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!
import '@fontsource/saira-condensed/400.css'
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/jetbrains-mono'
const paints = {
  argent: new URL('./assets/official-study-1.webp', import.meta.url).href,
  noir: new URL('./assets/official-study-2.webp', import.meta.url).href,
  ivory: new URL('./assets/official-study-3.webp', import.meta.url).href,
}
const names: Record<string, [string, string]> = {
  argent: ['Acoustics', 'Tourbillon 在声学测试空间中的官方幕后影像。'],
  noir: ['Listening', '用专注的聆听，理解每一个细节。'],
  ivory: ['Craft', '让手工触感，成为工程表达的一部分。'],
}
document.querySelectorAll<HTMLButtonElement>('[data-paint]').forEach(
  (b) =>
    (b.onclick = () => {
      const k = b.dataset.paint! as keyof typeof paints
      for (const id of ['#finish-car']) {
        $<HTMLImageElement>(id).src = paints[k]
        $<HTMLImageElement>(id).alt = `${names[k][0]} Bugatti 官方幕后摄影`
      }
      $('#paint-note').textContent = names[k].join(' — ')
      document
        .querySelectorAll('[data-paint]')
        .forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
    }),
)
const craft: Record<string, string> = {
  leather: '观察光线沿曲面移动，理解表面连续性与手工检查的关系。',
  metal: '从表面处理到最终检查，精度藏在细节之间。影像记录手工工作，不提供制造公差。',
  stitch: '手掌与工具接触曲面，让幕后工作中的专注成为画面的主角。',
}
document.querySelectorAll<HTMLButtonElement>('[data-hot]').forEach(
  (b) =>
    (b.onclick = () => {
      $('#craft-note').textContent = craft[b.dataset.hot!]
      document
        .querySelectorAll('[data-hot]')
        .forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
    }),
)
const index = $<HTMLDialogElement>('#index')
$('#index-open').onclick = () => index.showModal()
$('#index-close').onclick = () => index.close()
index.querySelectorAll('a').forEach((a) => (a.onclick = () => index.close()))

void announceReady('bugatti')
