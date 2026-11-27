import Section from './Section'

function Certificates({ items }) {
  return (
    <Section id="certificates" title="Сертифікати та курси">
      <ul>
        {items.map((cert) => (
          <li key={cert.id}>
            {cert.issuer}: {cert.title}
            {cert.url && <> (<a href={cert.url}>перевірити сертифікат</a>)</>}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Certificates
