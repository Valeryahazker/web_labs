import Section from './Section'

// У JSX атрибути пишуться в camelCase: htmlFor замість for, encType замість enctype
function ContactForm({ email }) {
  return (
    <Section id="contact" title="Написати мені">
      <form action={`mailto:${email}`} method="post" encType="text/plain">
        <p>
          <label htmlFor="name">Ім'я</label>
          <input type="text" id="name" name="name" placeholder="Ваше ім'я" required />
        </p>
        <p>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="you@example.com" required />
        </p>
        <p>
          <label htmlFor="topic">Тема</label>
          <select id="topic" name="topic">
            <option value="internship">Стажування</option>
            <option value="job">Робота</option>
            <option value="other">Інше</option>
          </select>
        </p>
        <p>
          <label htmlFor="message">Повідомлення</label>
          <textarea id="message" name="message" rows={5} required />
        </p>
        <button type="submit">Надіслати</button>
      </form>
    </Section>
  )
}

export default ContactForm
