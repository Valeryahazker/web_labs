// Один запис досвіду. Компонент повторно використовується для кожного місця роботи
function ExperienceItem({ position, company, year, note, details }) {
  return (
    <article>
      <h3>
        {position}, {company}
      </h3>
      <p>
        <time dateTime={year}>{year}</time>
        {note && `, ${note}`}
      </p>
      <ul>
        {details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
    </article>
  )
}

export default ExperienceItem
