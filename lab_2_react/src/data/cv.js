// Усі дані резюме зібрані в одному файлі.
// Компоненти отримують їх через props і лише відображають.

const email = 'sandrij.prof@gmail.com'

export const cv = {
  name: 'Андрій Савченко',
  title: 'Студент кібербезпеки. Напрям: тестування на проникнення та red team',
  avatar: { src: '/avatar.svg', alt: 'Аватар Андрія Савченка' },
  location: 'Львів, Україна',
  email,
  contacts: [
    { id: 'email', label: 'Email', text: email, href: `mailto:${email}` },
    {
      id: 'github',
      label: 'GitHub',
      text: 'github.com/Dwoe4ka',
      href: 'https://github.com/Dwoe4ka',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      text: 'linkedin.com/in/андрій-савченко-500928382',
      href: 'https://www.linkedin.com/in/андрій-савченко-500928382',
    },
  ],
  nav: [
    { id: 'about', label: 'Про мене' },
    { id: 'experience', label: 'Досвід' },
    { id: 'education', label: 'Освіта' },
    { id: 'skills', label: 'Навички' },
    { id: 'projects', label: 'Практика' },
    { id: 'reviews', label: 'Відгуки' },
    { id: 'certificates', label: 'Сертифікати' },
    { id: 'languages', label: 'Мови' },
    { id: 'contact', label: 'Написати мені' },
  ],
  experience: [
    {
      id: 'underdefense',
      position: 'Стажер з кібербезпеки',
      company: 'UnderDefense',
      year: '2026',
      note: '9 місяців. Напрями SOC і Security Consulting',
      details: [
        'Розгорнув Splunk, налаштував збір журналів Windows і Linux, писав правила виявлення',
        'Побудував конвеєр виявлення загроз в AWS: CloudTrail, GuardDuty і VPC Flow Logs ' +
          'з передаванням подій у Splunk',
        'Аналізував зразки шкідливого ПЗ для Windows і Linux, готував звіти про інциденти',
        'Виконував тріаж сповіщень SOC і збагачення індикаторів компрометації',
        'Працював над програмою відповідності вимогам у треку vCISO',
      ],
    },
    {
      id: 'aiesec',
      position: 'Partnership Development',
      company: 'AIESEC у Львові',
      year: '2026',
      details: [
        'Шукав партнерів і домовлявся про бартерну співпрацю для бізнес-заходу',
        'Захід на 130-150 учасників',
      ],
    },
  ],
  education: [
    {
      id: 'lpnu',
      school: 'Національний університет «Львівська політехніка»',
      degree: 'Бакалаврат, кібербезпека, 2025 - дотепер',
      details: [
        "Інститут комп'ютерних технологій, автоматики та метрології, " +
          'кафедра захисту інформації',
      ],
    },
    {
      id: 'college',
      school: 'Коледж, електроінженерія',
      degree: 'Диплом за спеціальністю в галузі електроінженерії',
      details: ['Два роки на вершині рейтингу успішності'],
    },
  ],
  skills: [
    {
      id: 'web',
      area: 'Безпека вебзастосунків',
      items: "OWASP Top 10: SQL-ін'єкції, XSS, CSRF, SSRF, SSTI, IDOR, вразливості JWT",
    },
    {
      id: 'systems',
      area: 'Системи та мережі',
      items: 'Адміністрування Windows і Linux, Active Directory, VLAN, маршрутизація, NAT',
    },
    {
      id: 'monitoring',
      area: 'Моніторинг і реагування',
      items: 'Splunk (SPL), Sysmon, auditd, тріаж інцидентів',
    },
    { id: 'cloud', area: 'Хмарна безпека', items: 'AWS: CloudTrail, GuardDuty, S3, SNS, SQS' },
    { id: 'analysis', area: 'Аналіз програм', items: 'Ghidra, FLOSS, radare2, GDB, pwntools' },
    { id: 'coding', area: 'Програмування', items: 'Python, C#, SQL, HTML, JavaScript' },
    {
      id: 'tools',
      area: 'Інструменти',
      items: 'Git, Docker, Kali Linux, GNS3, Cisco Packet Tracer',
    },
  ],
  projects: [
    {
      id: 'portswigger',
      title: 'PortSwigger Web Security Academy',
      url: 'https://portswigger.net/web-security',
      text: 'понад 30 лабораторних з вразливостей вебзастосунків',
    },
    {
      id: 'htb',
      title: 'Hack The Box',
      url: 'https://www.hackthebox.com',
      text: 'навчальні машини, підвищення привілеїв у Linux і Windows',
    },
    {
      id: 'thm',
      title: 'TryHackMe',
      url: 'https://tryhackme.com',
      text: 'кімнати з безпеки Active Directory і підвищення привілеїв',
    },
    { id: 'ctf', title: 'CTF', text: 'участь у двох змаганнях формату Capture The Flag' },
    {
      id: 'hackathon',
      title: 'BEST::HACKath0n',
      text:
        'дашборд телеметрії БПЛА на Flask і Plotly з перетворенням координат WGS-84 ' +
        'у локальну систему ENU',
    },
    {
      id: 'homelab',
      title: 'Домашня лабораторія',
      text: 'Kali Linux для практики з безпеки бездротових мереж',
    },
  ],
  certificates: [
    { id: 'ey', issuer: 'EY', title: 'комплаєнс-буткемп' },
    {
      id: 'prometheus',
      issuer: 'Prometheus',
      title: '«Безпека в інтернеті під час війни: практичний курс», 2026',
      url: 'https://certs.prometheus.org.ua/cert/dc333ae2dc6e4c9ca402f32f6f472bdd',
    },
  ],
  languages: [
    { id: 'uk', name: 'Українська', level: 'рідна' },
    { id: 'en', name: 'Англійська', level: 'робочий рівень' },
    { id: 'ja', name: 'Японська', level: 'початковий рівень, готуюся до JLPT' },
  ],
  updated: { iso: '2026-10-14', label: '14 жовтня 2026' },
}
