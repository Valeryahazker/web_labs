// Спільна обгортка для розділів: однакова структура <section> + <h2> без повторення коду.
// children - усе, що вкладено між <Section> і </Section>
function Section({ id, title, children }) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export default Section
