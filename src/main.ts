import './style.css'
import { brand, wallets } from './brand'

const hub = document.querySelector<HTMLElement>('#hub')
const sheet = document.querySelector<HTMLDialogElement>('#pay-sheet')
const openPay = document.querySelector<HTMLButtonElement>('#open-pay')
const closePay = document.querySelector<HTMLButtonElement>('#close-pay')
const copyBtn = document.querySelector<HTMLButtonElement>('#copy-alias')
const copyLabel = document.querySelector<HTMLElement>('#copy-label')
const toast = document.querySelector<HTMLElement>('#toast')
const walletList = document.querySelector<HTMLUListElement>('#wallet-list')
const logo = document.querySelector<HTMLImageElement>('.logo')
const igLink = document.querySelector<HTMLAnchorElement>('#link-instagram')
const menuLink = document.querySelector<HTMLAnchorElement>('#link-menu')
const aliasValue = document.querySelector<HTMLElement>('#alias-value')
const aliasTitular = document.querySelector<HTMLElement>('#alias-titular')
const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')

if (logo) logo.src = brand.logo
if (favicon) favicon.href = brand.favicon
if (igLink) igLink.href = brand.links.instagram
if (menuLink) menuLink.href = brand.links.menu
if (aliasValue) aliasValue.textContent = brand.alias
if (aliasTitular) aliasTitular.textContent = brand.titular

document.title = brand.name

async function copyAlias(): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(brand.alias)
    return true
  } catch {
    // Fallback for older browsers / insecure contexts
    const area = document.createElement('textarea')
    area.value = brand.alias
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

let toastTimer = 0

function showToast(message = '¡Alias copiado!') {
  if (!toast) return
  toast.hidden = false
  toast.textContent = message
  requestAnimationFrame(() => toast.classList.add('is-visible'))
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible')
    window.setTimeout(() => {
      toast.hidden = true
    }, 200)
  }, 1600)
}

function markCopied() {
  if (!copyBtn || !copyLabel) return
  copyBtn.classList.add('is-copied')
  copyLabel.textContent = '¡Copiado!'
  window.setTimeout(() => {
    copyBtn.classList.remove('is-copied')
    copyLabel.textContent = 'Copiar alias'
  }, 1400)
}

async function handleCopy() {
  const ok = await copyAlias()
  if (ok) {
    markCopied()
    showToast()
  } else {
    showToast('No se pudo copiar')
  }
}

function openSheet() {
  if (!sheet) return
  sheet.showModal()
  hub?.setAttribute('aria-hidden', 'true')
  closePay?.focus()
}

function closeSheet() {
  if (!sheet) return
  sheet.close()
  hub?.removeAttribute('aria-hidden')
  openPay?.focus()
}

function renderWallets() {
  if (!walletList) return
  const base = import.meta.env.BASE_URL
  walletList.replaceChildren(
    ...wallets.map((wallet) => {
      const li = document.createElement('li')
      const a = document.createElement('a')
      a.className = 'wallet'
      a.href = wallet.href
      a.rel = 'noopener'
      a.target = '_blank'
      a.dataset.wallet = wallet.id

      const img = document.createElement('img')
      img.src = `${base}wallets/${wallet.id}.jpg`
      img.alt = ''
      img.width = 64
      img.height = 64
      img.loading = 'lazy'
      img.decoding = 'async'

      const label = document.createElement('span')
      label.textContent = wallet.name

      a.append(img, label)
      a.addEventListener('click', async (event) => {
        event.preventDefault()
        await copyAlias()
        showToast('Alias copiado · abriendo app…')
        // Small delay so clipboard write lands before app switch on mobile
        window.setTimeout(() => {
          window.location.href = wallet.href
        }, 80)
      })

      li.append(a)
      return li
    }),
  )
}

openPay?.addEventListener('click', openSheet)
closePay?.addEventListener('click', closeSheet)
copyBtn?.addEventListener('click', () => {
  void handleCopy()
})

sheet?.addEventListener('cancel', (event) => {
  event.preventDefault()
  closeSheet()
})

sheet?.addEventListener('click', (event) => {
  if (event.target === sheet) closeSheet()
})

renderWallets()
