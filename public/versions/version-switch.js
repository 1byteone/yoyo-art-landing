// The classic site is a frozen build. Attach its selector once the original header mounts.
const classicSwitch = document.querySelector('.version-switch[hidden]')
if (classicSwitch) {
  const observer = new MutationObserver(attach)
  function attach() {
    const logo = document.querySelector('.site-header .wordmark')
    if (!logo) return
    observer.disconnect()
    logo.after(classicSwitch)
    classicSwitch.hidden = false
  }
  observer.observe(document.getElementById('root'), { childList: true, subtree: true })
  attach()
}

function dismissOutside(event) {
  const menu = document.querySelector('.version-switch[open]')
  if (menu && !menu.contains(event.target)) menu.open = false
}

document.addEventListener('pointerdown', dismissOutside)
document.addEventListener('focusin', dismissOutside)
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  const menu = document.querySelector('.version-switch[open]')
  if (!menu) return
  menu.open = false
  menu.querySelector('summary').focus()
})
window.addEventListener('pagehide', () => {
  document.querySelector('.version-switch[open]')?.removeAttribute('open')
})
