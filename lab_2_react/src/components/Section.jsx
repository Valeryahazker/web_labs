// Спільна обгортка-картка для всіх розділів: однакова структура <section> + <h2>.
// children - усе, що вкладено між <Section> і </Section>;
// className дає змогу додати класи ззовні, наприклад розтягнути картку на всю ширину сітки
function Section({ id, title, className = '', children }) {
  return (
    <section
      id={id}
      className={`scroll-mt-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-shadow duration-300 hover:shadow-lg target:ring-2 target:ring-sky-400 md:p-8 dark:bg-slate-900 dark:ring-slate-800 ${className}`}
    >
      <h2 className="mb-5 flex items-center gap-3 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
        <span className="h-6 w-1.5 rounded-full bg-sky-500" aria-hidden="true" />
        {title}
      </h2>
      {children}
    </section>
  )
}

export default Section
