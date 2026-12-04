import Section from './Section'

function Certificates({ items }) {
  return (
    <Section id="certificates" title="Сертифікати та курси">
      <ul className="space-y-4 text-sm">
        {items.map((cert) => (
          <li key={cert.id}>
            <p className="font-semibold text-slate-900 dark:text-white">{cert.issuer}</p>
            <p className="text-slate-600 first-letter:uppercase dark:text-slate-400">{cert.title}</p>
            {cert.url && (
              <a
                href={cert.url}
                className="mt-1 inline-block font-medium text-sky-700 hover:text-sky-900 hover:underline dark:text-sky-400 dark:hover:text-sky-300"
              >
                Перевірити сертифікат ↗
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Certificates
