import Section from './Section'

function Projects({ items }) {
  return (
    <Section id="projects" title="Практика та проєкти">
      <ul>
        {items.map((project) => (
          <li key={project.id}>
            {project.url ? <a href={project.url}>{project.title}</a> : project.title}:{' '}
            {project.text}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Projects
