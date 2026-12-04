// Збір інформації про систему й браузер, та сама логіка, що й у script.js першої частини

// Підписи для полів у футері
export const LABELS = {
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

// Браузери на Chromium дають точніші дані через User-Agent Client Hints
async function getClientHints(os) {
  if (!navigator.userAgentData) return {}

  let hints
  try {
    hints = await navigator.userAgentData.getHighEntropyValues([
      'architecture', 'bitness', 'platformVersion', 'fullVersionList',
    ])
  } catch {
    return {}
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

export async function collectSystemInfo() {
  const ua = navigator.userAgent
  const os = detectOS(ua)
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
  return { ...info, ...(await getClientHints(os)) }
}
