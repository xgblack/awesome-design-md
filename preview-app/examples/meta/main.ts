import '@fontsource-variable/inter'
import { announceReady } from '../_shared/runtime.ts'
const $ = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!
const views = {
  wide: new URL('./assets/official-unboxing.webp', import.meta.url).href,
  portrait: new URL('./assets/official-unboxing-mobile.webp', import.meta.url).href,
}
const readings: Record<string, [string, string]> = {
  form: ['形态与细节', '沿镜框、镜腿与收纳盒的线条，观察产品如何保持熟悉的形态。'],
  everyday: [
    '日常与场景',
    '双手取出眼镜的动作，让产品的尺度、使用场景与出发前的仪式感一同进入画面。',
  ],
}
document.querySelectorAll<HTMLButtonElement>('[data-view]').forEach((button) => {
  button.onclick = () => {
    const view = button.dataset.view! as keyof typeof views
    $<HTMLImageElement>('#glasses').src = views[view]
    $<HTMLImageElement>('#glasses').alt =
      view === 'wide' ? 'Meta 官方智能眼镜完整开箱场景' : 'Meta 官方智能眼镜纵向开箱近景'
    $('#view-status').textContent = view === 'wide' ? '01 / 02 · 完整场景' : '02 / 02 · 近景构图'
    document
      .querySelectorAll('[data-view]')
      .forEach((other) => other.setAttribute('aria-pressed', String(other === button)))
  }
})
$('#reading').onchange = () => {
  $('#reading-note').textContent = readings[$<HTMLSelectElement>('#reading').value][1]
}
$('#summary').onclick = () => {
  const [title, copy] = readings[$<HTMLSelectElement>('#reading').value]
  $('#result-title').textContent = title
  $('#result-copy').textContent = copy
  $<HTMLDialogElement>('#result').showModal()
}
$('#close').onclick = () => $<HTMLDialogElement>('#result').close()
void announceReady('meta')
