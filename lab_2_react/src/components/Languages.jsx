import Section from './Section'

function Languages({ items }) {
  return (
    <Section id="languages" title="Мови">
      <ul>
        {items.map((language) => (
          <li key={language.id}>
            {language.name}: {language.level}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Languages
