// script.js - логіка резюме (ЛР4, Частина 1; надсилання форми на власний сервер - ЛР6)
// Підключено в index.html з атрибутом defer: виконується після розбору всієї розмітки
'use strict'

const VARIANT = 22 // мій номер у журналі групи
const REVIEWS_URL = `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`
const SYSTEM_INFO_KEY = 'systemInfo'
const FEEDBACK_SHOWN_KEY = 'feedbackShown'
const FEEDBACK_DELAY_MS = 60 * 1000 // одна хвилина

// Підписи для полів інформації про систему у футері
const LABELS = {
  os: 'Операційна система',
  osVersion: 'Версія ОС',
  architecture: 'Архітектура процесора',
  browser: 'Браузер',
  userAgent: 'User-Agent',
  platform: 'Платформа',
  language: 'Мова браузера',
  languages: 'Бажані мови',
  cookiesEnabled: 'Cookies увімкнено',
  online: 'Підключення до мережі',
  cpuCores: 'Логічних ядер процесора',
  touchPoints: 'Точок дотику екрана',
  screen: 'Екран',
  timeZone: 'Часовий пояс',
}

/* ===== 1. Інформація про систему й браузер у localStorage ===== */

// Назва браузера з рядка User-Agent. Порядок перевірок важливий:
// рядок Edge та Opera теж містить "Chrome", а рядок Chrome - "Safari"
function detectBrowser(ua) {
  const rules = [
    ['Microsoft Edge', /Edg(?:e|A|iOS)?\/([\d.]+)/],
    ['Opera', /OPR\/([\d.]+)/],
    ['Firefox', /(?:Firefox|FxiOS)\/([\d.]+)/],
    ['Chrome', /(?:Chrome|CriOS)\/([\d.]+)/],
    ['Safari', /Version\/([\d.]+).*Safari/],
  ]
  for (const [name, pattern] of rules) {
    const match = ua.match(pattern)
    if (match) return `${name} ${match[1]}`
  }
  return 'невідомий'
}

function detectOS(ua) {
  if (ua.includes('Windows')) return 'Windows'
  if (/iPhone|iPad|iPod/.test(ua)) return 'iOS'
  if (ua.includes('Mac OS X')) return 'macOS'
  if (ua.includes('Android')) return 'Android'
  if (ua.includes('CrOS')) return 'ChromeOS'
  if (ua.includes('Linux')) return 'Linux'
  return 'невідома'
}

// Браузери на Chromium дають точніші дані через User-Agent Client Hints:
// сам рядок User-Agent у них "заморожений" (наприклад, завжди Mac OS X 10_15_7)
async function getClientHints(os) {
  if (!navigator.userAgentData) return {}

  let hints
  try {
    hints = await navigator.userAgentData.getHighEntropyValues([
      'architecture', 'bitness', 'platformVersion', 'fullVersionList',
    ])
  } catch {
    return {} // браузер може відмовити, тоді лишаються дані з User-Agent
  }
  const result = {}

  if (hints.platformVersion) {
    const major = Number.parseInt(hints.platformVersion, 10)
    // Windows 11 повідомляє platformVersion від 13 і вище, Windows 10 - нижче
    result.osVersion = os === 'Windows' ? (major >= 13 ? '11' : '10') : hints.platformVersion
  }
  if (hints.architecture) {
    result.architecture = hints.bitness
      ? `${hints.architecture}, ${hints.bitness}-біт`
      : hints.architecture
  }
  const brand = hints.fullVersionList?.find((item) => !/Not.?A.?Brand|Chromium/.test(item.brand))
  if (brand) result.browser = `${brand.brand} ${brand.version}`

  return result
}

async function collectSystemInfo() {
  const ua = navigator.userAgent
  const os = detectOS(ua)
  // Версію ОС та архітектуру дає лише Client Hints, тому спершу "невідомо"
  const info = {
    os,
    osVersion: 'невідомо',
    architecture: 'невідомо',
    browser: detectBrowser(ua),
    userAgent: ua,
    platform: navigator.platform || 'невідомо',
    language: navigator.language,
    languages: navigator.languages.join(', '),
    cookiesEnabled: navigator.cookieEnabled ? 'так' : 'ні',
    online: navigator.onLine ? 'є' : 'немає',
    cpuCores: String(navigator.hardwareConcurrency ?? 'невідомо'),
    touchPoints: String(navigator.maxTouchPoints),
    screen: `${screen.width}×${screen.height}, масштаб ${window.devicePixelRatio}`,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  }
  // Дані Client Hints точніші, тому перезаписують знайдене в User-Agent
  return { ...info, ...(await getClientHints(os)) }
}

// localStorage зберігає лише рядки, тому для об'єктів - JSON.parse
function parseStored(text) {
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

function addRow(list, label, value) {
  const term = document.createElement('dt')
  const description = document.createElement('dd')
  term.textContent = label
  description.textContent = value
  list.append(term, description)
}

// Виводить у футер усе, що лежить у localStorage
function renderStorage() {
  const list = document.getElementById('storage-info')
  list.replaceChildren()

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    const value = parseStored(localStorage.getItem(key))

    if (value !== null && typeof value === 'object') {
      for (const [field, text] of Object.entries(value)) {
        addRow(list, LABELS[field] ?? field, text)
      }
    } else {
      addRow(list, key, value)
    }
  }
}

async function saveSystemInfo() {
  const info = await collectSystemInfo()
  localStorage.setItem(SYSTEM_INFO_KEY, JSON.stringify(info))
  renderStorage()
}

/* ===== 2. Відгуки роботодавців з JSONPlaceholder ===== */

// Текст з сервера вставляється через textContent, а не innerHTML:
// так HTML у відповіді не виконається, і XSS неможливий
function createReviewCard(comment) {
  const card = document.createElement('li')
  const title = document.createElement('h3')
  const text = document.createElement('blockquote')
  const author = document.createElement('p')

  card.className = 'review'
  author.className = 'review-author'
  title.textContent = comment.name
  text.textContent = comment.body
  author.textContent = comment.email

  card.append(title, text, author)
  return card
}

async function loadReviews() {
  const list = document.getElementById('reviews-list')
  const status = document.getElementById('reviews-status')

  try {
    const response = await fetch(REVIEWS_URL)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)

    const comments = await response.json()
    // Коментарі додаються в тому порядку, в якому прийшли з сервера
    for (const comment of comments) {
      list.append(createReviewCard(comment))
    }
    status.hidden = true
  } catch (error) {
    status.textContent = 'Не вдалося завантажити відгуки. Спробуйте оновити сторінку.'
    console.error('Помилка завантаження відгуків:', error)
  }
}

/* ===== 3. Модальне вікно із формою зворотного зв'язку ===== */

function setupFeedbackDialog() {
  const dialog = document.getElementById('feedback-dialog')
  const wasShown = () => sessionStorage.getItem(FEEDBACK_SHOWN_KEY) !== null
  const open = () => {
    if (!dialog.open) dialog.showModal()
  }

  document.getElementById('feedback-open').addEventListener('click', open)
  document.getElementById('feedback-close').addEventListener('click', () => dialog.close())

  // Закрите або надіслане вікно більше не відкривається само до кінця сесії вкладки
  const remember = () => sessionStorage.setItem(FEEDBACK_SHOWN_KEY, 'true')
  dialog.addEventListener('close', remember)
  dialog.querySelector('form').addEventListener('submit', remember)

  setTimeout(() => {
    if (!wasShown()) open()
  }, FEEDBACK_DELAY_MS)
}

/* ===== 4. Надсилання форми на Node.js-сервер (ЛР6) ===== */

// Відносна адреса: запит іде на той самий сервер, з якого завантажено сторінку,
// тож працює і через localhost, і через IP-адресу в локальній мережі
const CONTACT_URL = '/api/contact'

function setupContactForm() {
  const form = document.getElementById('contact-form')
  const status = document.getElementById('form-status')
  const submitButton = form.querySelector('button[type="submit"]')

  const showStatus = (text, isError) => {
    status.textContent = text
    status.classList.toggle('is-error', isError)
    status.hidden = false
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault() // без перезавантаження сторінки
    // name, email, subject, phone і message з полів форми
    const values = Object.fromEntries(new FormData(form))
    submitButton.disabled = true

    try {
      const response = await fetch(CONTACT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const result = await response.json()
      if (response.ok) {
        showStatus(result.message, false)
        form.reset() // поля очищаються лише після успішного збереження
      } else {
        showStatus(result.error, true)
      }
    } catch (error) {
      showStatus("Не вдалося зв'язатися із сервером. Спробуйте пізніше.", true)
      console.error('Помилка надсилання форми:', error)
    } finally {
      submitButton.disabled = false
    }
  })
}

/* ===== 5. Денна й нічна тема ===== */

// Початкову тему за часом доби ставить невеликий скрипт у head,
// тут лише ручний перемикач
function setupThemeToggle() {
  const root = document.documentElement
  const button = document.getElementById('theme-toggle')
  const updateLabel = () => {
    button.textContent = root.dataset.theme === 'dark' ? 'Денна тема' : 'Нічна тема'
  }

  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
    updateLabel()
  })
  updateLabel()
}

setupThemeToggle()
setupFeedbackDialog()
setupContactForm()
saveSystemInfo()
loadReviews()
