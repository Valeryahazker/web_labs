function Header({ name, title, avatar, location, contacts, nav }) {
  return (
    <header id="top">
      <img src={avatar.src} alt={avatar.alt} width={120} height={120} />
      <h1>{name}</h1>
      <p>{title}</p>
      <address>
        <ul>
          <li>Місто: {location}</li>
          {contacts.map((contact) => (
            <li key={contact.id}>
              {contact.label}: <a href={contact.href}>{contact.text}</a>
            </li>
          ))}
        </ul>
      </address>
      <nav>
        <ul>
          {nav.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header
