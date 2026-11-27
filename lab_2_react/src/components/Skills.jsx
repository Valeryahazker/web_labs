import { Fragment } from 'react'
import Section from './Section'

function Skills({ items }) {
  return (
    <Section id="skills" title="Навички">
      <dl>
        {items.map((skill) => (
          // Fragment з key групує пару dt + dd, не додаючи в DOM зайвого елемента
          <Fragment key={skill.id}>
            <dt>{skill.area}</dt>
            <dd>{skill.items}</dd>
          </Fragment>
        ))}
      </dl>
    </Section>
  )
}

export default Skills
