import Section from './Section'

function Education({ items }) {
  return (
    <Section id="education" title="Освіта">
      {items.map((item) => (
        <article key={item.id}>
          <h3>{item.school}</h3>
          <p>{item.degree}</p>
          {item.details.map((detail) => (
            <p key={detail}>{detail}</p>
          ))}
        </article>
      ))}
    </Section>
  )
}

export default Education
