import { useEffect, useState } from 'react'
import Section from './Section'

// Адреса форми з Formspree: YOUR_FORM_ID замінити на свій ідентифікатор
const FORMSPREE_URL = 'https://formspree.io/f/mjyrbagn'
const SHOWN_KEY = 'feedbackShown'
const DELAY_MS = 60 * 1000 // одна хвилина

// Однакові класи для всіх підписів і полів винесені в константи
const labelClass = 'mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300'
const fieldClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-xs transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100 focus:outline-hidden user-invalid:border-rose-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-sky-900'
const buttonClass =
  'rounded-lg px-6 py-2.5 font-semibold transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600'

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false)

  // Через хвилину відкриваємо форму, якщо в цій сесії вікно ще не закривали.
  // Прибирання (clearTimeout) скасовує таймер, якщо компонент зникне раніше
  useEffect(() => {
    if (sessionStorage.getItem(SHOWN_KEY)) return
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem(SHOWN_KEY)) setIsOpen(true)
    }, DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  // Поки вікно відкрите, клавіша Escape його закриває
  useEffect(() => {
    if (!isOpen) return
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        sessionStorage.setItem(SHOWN_KEY, 'true')
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // Закрите або надіслане вікно більше не відкривається само до кінця сесії вкладки
  function remember() {
    sessionStorage.setItem(SHOWN_KEY, 'true')
  }

  function close() {
    remember()
    setIsOpen(false)
  }

  return (
    <>
      <Section id="contact" title="Написати мені" className="lg:col-span-3">
        <p className="mb-4 text-slate-700 dark:text-slate-300">
          Маєте пропозицію стажування чи роботи? Форма відкриється у вікні, а повідомлення
          прийде мені на пошту.
        </p>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className={`${buttonClass} bg-sky-600 text-white shadow-sm hover:bg-sky-700`}
        >
          Відкрити форму
        </button>
      </Section>

      {/* Умовний рендеринг: вікна немає в DOM, поки isOpen дорівнює false */}
      {isOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="feedback-title"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 md:p-8 dark:bg-slate-900 dark:ring-slate-700"
          >
            <h2 id="feedback-title" className="text-xl font-bold text-slate-900 dark:text-white">
              Написати мені
            </h2>
            <p className="mt-1 mb-5 text-sm text-slate-500 dark:text-slate-400">
              Повідомлення надсилається мені на пошту через сервіс Formspree.
            </p>
            <form
              action={FORMSPREE_URL}
              method="POST"
              onSubmit={remember}
              className="grid gap-4 sm:grid-cols-2"
            >
              <input type="hidden" name="_subject" value="Нове повідомлення з сайту-резюме" />
              <p>
                <label htmlFor="name" className={labelClass}>
                  Ім'я
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="Ваше ім'я"
                  required
                  autoFocus
                  className={fieldClass}
                />
              </p>
              <p>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className={fieldClass}
                />
              </p>
              <p className="sm:col-span-2">
                <label htmlFor="phone" className={labelClass}>
                  Номер телефону
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+380 XX XXX XX XX"
                  className={fieldClass}
                />
              </p>
              <p className="sm:col-span-2">
                <label htmlFor="message" className={labelClass}>
                  Повідомлення
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className={`${fieldClass} resize-y`}
                />
              </p>
              <div className="flex flex-wrap gap-3 sm:col-span-2">
                <button
                  type="submit"
                  className={`${buttonClass} bg-sky-600 text-white shadow-sm hover:bg-sky-700`}
                >
                  Надіслати
                </button>
                <button
                  type="button"
                  onClick={close}
                  className={`${buttonClass} border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800`}
                >
                  Закрити
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default ContactForm
