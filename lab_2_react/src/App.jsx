import { cv } from './data/cv'
import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import Languages from './components/Languages'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

// Кореневий компонент: збирає сторінку з окремих частин і передає їм дані через props
function App() {
  return (
    <>
      <Header
        name={cv.name}
        title={cv.title}
        avatar={cv.avatar}
        location={cv.location}
        contacts={cv.contacts}
        nav={cv.nav}
      />
      <main>
        <About />
        <Experience items={cv.experience} />
        <Education items={cv.education} />
        <Skills items={cv.skills} />
        <Projects items={cv.projects} />
        <Certificates items={cv.certificates} />
        <Languages items={cv.languages} />
        <ContactForm email={cv.email} />
      </main>
      <Footer name={cv.name} updated={cv.updated} />
    </>
  )
}

export default App
