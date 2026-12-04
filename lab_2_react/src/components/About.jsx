import Section from './Section'

// Текст містить вбудовану розмітку (abbr, strong, em), тому він записаний прямо в JSX.
// {' '} потрібен там, де текст і тег стоять на різних рядках: такий пробіл JSX прибирає
function About() {
  return (
    <Section id="about" title="Про мене">
      <div className="space-y-3 leading-relaxed text-slate-700 dark:text-slate-300">
        <p>
          Студент другого курсу спеціальності «Кібербезпека» Національного університету
          «Львівська політехніка». Маю базу з адміністрування Windows і Linux, мережевої
          безпеки, безпеки вебзастосунків, хмарної безпеки{' '}
          <abbr title="Amazon Web Services" className="cursor-help">
            AWS
          </abbr>{' '}
          та аналізу шкідливого програмного забезпечення.
        </p>
        <p>
          Розвиваюся в напрямі{' '}
          <strong className="font-semibold text-slate-900 dark:text-white">
            тестування на проникнення
          </strong>{' '}
          та <em>red team</em>: проходжу навчальні лабораторії й беру участь у{' '}
          <abbr title="Capture The Flag" className="cursor-help">
            CTF
          </abbr>
          -змаганнях. Відкритий до стажувань і посад початкового рівня.
        </p>
      </div>
    </Section>
  )
}

export default About
