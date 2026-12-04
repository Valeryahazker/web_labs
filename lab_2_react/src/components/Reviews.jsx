import { useEffect, useState } from 'react'
import Section from './Section'

const VARIANT = 22 // мій номер у журналі групи
const REVIEWS_URL = `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`

function Reviews() {
  const [reviews, setReviews] = useState([])
  const [status, setStatus] = useState('loading') // 'loading' | 'ready' | 'error'

  // Запит виконується один раз після монтування (порожній масив залежностей).
  // AbortController скасовує запит, якщо компонент демонтується раніше відповіді
  useEffect(() => {
    const controller = new AbortController()

    async function loadReviews() {
      try {
        const response = await fetch(REVIEWS_URL, { signal: controller.signal })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        setReviews(await response.json())
        setStatus('ready')
      } catch (error) {
        if (error.name === 'AbortError') return
        console.error('Помилка завантаження відгуків:', error)
        setStatus('error')
      }
    }

    loadReviews()
    return () => controller.abort()
  }, [])

  return (
    <Section id="reviews" title="Відгуки роботодавців">
      {status === 'loading' && <p className="text-slate-500 dark:text-slate-400">Завантаження відгуків...</p>}
      {status === 'error' && (
        <p className="text-rose-700 dark:text-rose-400">
          Не вдалося завантажити відгуки. Спробуйте оновити сторінку.
        </p>
      )}
      <ul className="grid gap-4 sm:grid-cols-2">
        {reviews.map((review) => (
          <li
            key={review.id}
            className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/60"
          >
            <h3 className="font-semibold text-slate-900 first-letter:uppercase dark:text-white">
              {review.name}
            </h3>
            <blockquote className="mt-2 grow border-l-4 border-sky-300 pl-3 text-sm text-slate-600 italic first-letter:uppercase dark:border-sky-700 dark:text-slate-300">
              {review.body}
            </blockquote>
            <p className="mt-3 text-sm font-semibold text-sky-700 dark:text-sky-400">{review.email}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Reviews
