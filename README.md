# Лабораторні роботи №2-6: резюме на HTML, CSS, JavaScript, React і Node.js

Курс «Технології вебпрограмування», НУ «Львівська політехніка».

- `index.html` - резюме на HTML (ЛР2, Частина 1)
- `styles.css` - оформлення цього резюме чистим CSS (ЛР3, Частина 1)
- `script.js` - інформація про систему в localStorage, відгуки з JSONPlaceholder,
  модальне вікно з формою Formspree, денна й нічна тема (ЛР4, Частина 1)
- `lab_2_react/` - те саме резюме на React-компонентах (ЛР2), оформлене
  Tailwind CSS 4 (ЛР3) і з тими самими функціями на хуках React (ЛР4)
- `lab6-server/` - Node.js-сервер на Koa: віддає HTML-версію резюме й зберігає
  звернення з форми у файл `data/feedback.jsonl` (ЛР6)

## Розгорнуті версії (ЛР5)

- HTML-версія: https://web-labs-kappa.vercel.app
- React-версія: https://lab-2-react-hazel.vercel.app

## Запуск HTML-версії

Formspree не приймає форми зі сторінок, відкритих як файл (`file://`),
тому сторінку треба віддавати локальним сервером:

```bash
python3 -m http.server 8000
```

Після запуску сторінка відкривається за адресою http://localhost:8000

## Запуск React-версії

```bash
cd lab_2_react
npm install
npm run dev
```

Після запуску сторінка відкривається за адресою http://localhost:5173

## Запуск Node.js-сервера (ЛР6)

```bash
cd lab6-server
npm install
npm start
```

Сайт відкривається за адресою http://localhost:3000, а з інших пристроїв у тій
самій мережі - за IP-адресою комп'ютера, яку сервер друкує після запуску.
Звернення з форми дописуються у `lab6-server/data/feedback.jsonl`, і в
репозиторій цей файл не потрапляє.
