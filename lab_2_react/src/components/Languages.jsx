import Section from './Section'

function Languages({ items }) {
  return (
    <Section id="languages" title="Мови">
      <ul className="space-y-2">
        {items.map((language) => (
          <li
            key={language.id}
            className="flex items-baseline justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2 text-sm dark:bg-slate-800/60"
          >
            <span className="font-medium text-slate-900 dark:text-white">{language.name}</span>
            <span className="text-right text-slate-500 dark:text-slate-400">{language.level}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Languages
