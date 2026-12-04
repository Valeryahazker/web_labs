import { Fragment } from 'react'
import Section from './Section'

function Skills({ items }) {
  return (
    <Section id="skills" title="Навички">
      <dl>
        {items.map((skill) => (
          // Fragment з key групує пару dt + dd, не додаючи в DOM зайвого елемента
          <Fragment key={skill.id}>
            <dt className="mt-4 text-xs font-semibold tracking-wider text-sky-700 uppercase first:mt-0 dark:text-sky-400">
              {skill.area}
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {skill.items}
            </dd>
          </Fragment>
        ))}
      </dl>
    </Section>
  )
}

export default Skills
