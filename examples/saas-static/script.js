const menuToggle = document.querySelector('.menu-toggle')
const primaryNav = document.querySelector('#primary-nav')
const planToggle = document.querySelector('.plan-toggle')
const price = document.querySelector('.price strong')
const billingCaption = document.querySelector('.billing-caption')
const signupForm = document.querySelector('.signup-form')
const toast = document.querySelector('.toast')
let toastTimeout

function showToast(message) {
  if (!toast) return
  toast.textContent = message
  toast.classList.add('is-visible')
  window.clearTimeout(toastTimeout)
  toastTimeout = window.setTimeout(() => toast.classList.remove('is-visible'), 3200)
}

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true'
  menuToggle.setAttribute('aria-expanded', String(!isOpen))
  primaryNav?.classList.toggle('is-open', !isOpen)
})

primaryNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false')
    primaryNav.classList.remove('is-open')
  })
})

planToggle?.addEventListener('click', () => {
  const isYearly = planToggle.getAttribute('aria-pressed') !== 'true'
  planToggle.setAttribute('aria-pressed', String(isYearly))
  if (price) price.textContent = `$${price.dataset[isYearly ? 'yearly' : 'monthly']}`
  if (billingCaption) billingCaption.textContent = isYearly
    ? 'Billed yearly. Cancel anytime.'
    : 'Billed monthly. Cancel anytime.'
})

signupForm?.addEventListener('submit', (event) => {
  event.preventDefault()
  showToast('Thanks for your interest. Your free trial is ready to set up!')
})

document.querySelectorAll('[data-toast]').forEach((button) => {
  button.addEventListener('click', (event) => {
    if (button instanceof HTMLAnchorElement) event.preventDefault()
    showToast(button.dataset.toast ?? '')
  })
})
