function Footer({ name, updated }) {
  // Рік беремо з дати оновлення, щоб не дублювати його вручну
  const year = updated.iso.slice(0, 4)

  return (
    <footer>
      <p>
        © {year} {name}. Останнє оновлення:{' '}
        <time dateTime={updated.iso}>{updated.label}</time>.
      </p>
      <p>
        <a href="#top">На початок сторінки</a>
      </p>
    </footer>
  )
}

export default Footer
