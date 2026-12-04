// Один запис досвіду. Компонент повторно використовується для кожного місця роботи.
// Ліва рамка (border-l-2) утворює лінію, а span з absolute - точку на ній;
// last:pb-0 прибирає відступ після останнього запису
function ExperienceItem({ position, company, year, note, details }) {
  return (
    <article className="relative border-l-2 border-sky-100 pb-8 pl-6 last:pb-0 dark:border-sky-900">
      <span
        className="absolute top-1.5 -left-[9px] size-4 rounded-full border-[3px] border-white bg-sky-500 ring-2 ring-sky-200 dark:border-slate-900 dark:ring-sky-800"
        aria-hidden="true"
      />
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
        {position}, <span className="text-sky-700 dark:text-sky-400">{company}</span>
      </h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        <time dateTime={year}>{year}</time>
        {note && `, ${note}`}
      </p>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700 marker:text-sky-500 dark:text-slate-300">
        {details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
    </article>
  )
}

export default ExperienceItem
