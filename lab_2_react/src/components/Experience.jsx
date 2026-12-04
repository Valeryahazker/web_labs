import Section from './Section'
import ExperienceItem from './ExperienceItem'

// Обгортка з відступом зліва, щоб точки на лінії не прилипали до краю картки
function Experience({ items }) {
  return (
    <Section id="experience" title="Досвід">
      <div className="ml-2">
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
      </div>
    </Section>
  )
}

export default Experience
