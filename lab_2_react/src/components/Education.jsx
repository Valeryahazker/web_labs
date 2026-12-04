import Section from './Section'

// divide-y малює лінію між записами, first: і last: прибирають крайні відступи
function Education({ items }) {
  return (
    <Section id="education" title="Освіта">
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {items.map((item) => (
          <article key={item.id} className="py-4 first:pt-0 last:pb-0">
            <h3 className="font-semibold text-slate-900 dark:text-white">{item.school}</h3>
            <p className="mt-1 text-sm font-medium text-sky-700 dark:text-sky-400">{item.degree}</p>
            {item.details.map((detail) => (
              <p key={detail} className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {detail}
              </p>
            ))}
          </article>
        ))}
      </div>
    </Section>
  )
}

export default Education
