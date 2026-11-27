import Section from './Section'
import ExperienceItem from './ExperienceItem'

function Experience({ items }) {
  return (
    <Section id="experience" title="Досвід">
      {items.map((job) => (
        <ExperienceItem
          key={job.id}
          position={job.position}
          company={job.company}
          year={job.year}
          note={job.note}
          details={job.details}
        />
      ))}
    </Section>
  )
}

export default Experience
