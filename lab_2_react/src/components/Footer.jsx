import { useEffect, useState } from 'react'
import { collectSystemInfo, LABELS } from '../utils/systemInfo'

const STORAGE_KEY = 'systemInfo'

function Footer({ name, updated }) {
  // Рік беремо з дати оновлення, щоб не дублювати його вручну
  const year = updated.iso.slice(0, 4)
  const [systemInfo, setSystemInfo] = useState(null)

  // Після монтування: зібрати дані (userAgent, platform та інші), зберегти в localStorage
  // і вже звідти прочитати для показу. ignore не дає оновити стан, якщо компонент
  // встиг демонтуватися, поки дані збиралися
  useEffect(() => {
    let ignore = false
    collectSystemInfo().then((info) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(info))
      if (!ignore) setSystemInfo(JSON.parse(localStorage.getItem(STORAGE_KEY)))
    })
    return () => {
      ignore = true
    }
  }, [])

  return (
    <footer className="border-t border-slate-200 bg-white py-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
      {systemInfo && (
        <section
          aria-labelledby="system-info-title"
          className="mx-auto mb-8 max-w-4xl rounded-2xl bg-slate-50 p-6 text-left ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800"
        >
          <h2 id="system-info-title" className="font-semibold text-slate-900 dark:text-white">
            Ваша система
          </h2>
          <p className="mt-1 mb-4">Ці дані сторінка зібрала й зберегла в localStorage вашого браузера.</p>
          <dl className="grid gap-x-6 gap-y-1.5 sm:grid-cols-[max-content_minmax(0,1fr)]">
            {Object.entries(systemInfo).map(([key, value]) => (
              <div key={key} className="contents">
                <dt className="font-medium text-slate-700 dark:text-slate-300">{LABELS[key] ?? key}</dt>
                <dd className="mb-2 break-words sm:mb-0">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      <p>
        © {year} {name}. Останнє оновлення:{' '}
        <time dateTime={updated.iso}>{updated.label}</time>.
      </p>
      <p className="mt-2">
        <a
          href="#top"
          className="font-medium text-sky-700 transition-colors hover:text-sky-900 hover:underline dark:text-sky-400 dark:hover:text-sky-300"
        >
          На початок сторінки ↑
        </a>
      </p>
    </footer>
  )
}

export default Footer
