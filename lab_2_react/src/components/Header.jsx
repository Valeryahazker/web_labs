// Однакові класи "капсули" для кожного контакту винесені в константу
const chip = 'rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/15'

// Стан теми живе в App, шапка лише показує кнопку й повідомляє про натискання
function Header({ name, title, avatar, location, contacts, nav, theme, onToggleTheme }) {
  return (
    <header
      id="top"
      className="bg-linear-to-br from-slate-900 via-slate-800 to-sky-900 text-white dark:from-slate-950 dark:via-slate-900 dark:to-sky-950"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 text-center sm:px-6 md:flex-row md:gap-8 md:py-14 md:text-left">
        <img
          src={avatar.src}
          alt={avatar.alt}
          width={120}
          height={120}
          className="size-32 shrink-0 rounded-full shadow-xl ring-4 ring-sky-400/50"
        />
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">{name}</h1>
          <p className="mt-3 text-lg text-sky-200">{title}</p>
          <address className="mt-5 not-italic">
            <ul className="flex flex-wrap justify-center gap-2 text-sm md:justify-start">
              <li className={chip}>Місто: {location}</li>
              {contacts.map((contact) => (
                <li key={contact.id} className={chip}>
                  {contact.label}:{' '}
                  <a
                    href={contact.href}
                    className="font-medium text-sky-300 transition-colors hover:text-white hover:underline"
                  >
                    {contact.text}
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </div>
        <button
          type="button"
          onClick={onToggleTheme}
          className="shrink-0 rounded-full px-4 py-1.5 text-sm font-medium ring-1 ring-white/30 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 md:ml-auto md:self-start"
        >
          {theme === 'dark' ? 'Денна тема' : 'Нічна тема'}
        </button>
      </div>
      <nav className="border-t border-white/10 bg-slate-950/30">
        <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-1 px-4 py-3 sm:px-6 md:justify-start">
          {nav.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="block rounded-full px-4 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-sky-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
