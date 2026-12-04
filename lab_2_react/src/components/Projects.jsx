import Section from './Section'

// Плитки в сітці: на телефоні одна колонка, від sm дві.
// first-letter:uppercase робить першу літеру опису великою, не змінюючи даних
function Projects({ items }) {
  return (
    <Section id="projects" title="Практика та проєкти">
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((project) => (
          <li
            key={project.id}
            className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white hover:shadow-md dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-sky-700 dark:hover:bg-slate-800"
          >
            <p className="font-semibold text-slate-900 dark:text-white">
              {project.url ? (
                <a href={project.url} className="text-sky-700 hover:underline dark:text-sky-400">
                  {project.title}
                </a>
              ) : (
                project.title
              )}
            </p>
            <p className="mt-1 text-sm text-slate-600 first-letter:uppercase dark:text-slate-400">
              {project.text}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default Projects
