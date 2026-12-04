import { useEffect, useState } from 'react'
import { cv } from './data/cv'
import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Reviews from './components/Reviews'
import Certificates from './components/Certificates'
import Languages from './components/Languages'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

// Кореневий компонент: збирає сторінку з окремих частин і передає їм дані через props.
// На великих екранах (lg) сітка має три колонки: основний вміст займає дві,
// бічна панель одну. На вужчих екранах усе йде в одну колонку
function App() {
  const [theme, setTheme] = useState('light')

  // Автоматична тема при першому завантаженні: з 07:00 до 21:00 світла, решту часу темна.
  // Методичка вимагає саме useEffect; лінтер радить обчислити тему одразу
  // в useState(() => ...), тоді не буде зайвого рендеру
  useEffect(() => {
    const hour = new Date().getHours()
    setTheme(hour >= 7 && hour < 21 ? 'light' : 'dark')
  }, [])

  // Ручне перемикання кнопкою в шапці
  function toggleTheme() {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  // Клас dark на обгортці вмикає всі класи з префіксом dark: усередині неї
  return (
    <div
      className={`${theme === 'dark' ? 'dark scheme-dark' : ''} min-h-screen bg-slate-100 text-slate-800 antialiased transition-colors dark:bg-slate-950 dark:text-slate-200`}
    >
      <Header
        name={cv.name}
        title={cv.title}
        avatar={cv.avatar}
        location={cv.location}
        contacts={cv.contacts}
        nav={cv.nav}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <About />
          <Experience items={cv.experience} />
          <Projects items={cv.projects} />
          <Reviews />
        </div>
        <aside className="space-y-6">
          <Skills items={cv.skills} />
          <Education items={cv.education} />
          <Certificates items={cv.certificates} />
          <Languages items={cv.languages} />
        </aside>
        <ContactForm />
      </main>
      <Footer name={cv.name} updated={cv.updated} />
    </div>
  )
}

export default App
