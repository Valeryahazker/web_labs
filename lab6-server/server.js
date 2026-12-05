// server.js - Node.js-сервер на Koa (ЛР6, варіант 22: Koa, необов'язкове поле phone)
// Віддає сайт-резюме з public/, приймає форму на POST /api/contact
// і дописує кожне звернення окремим рядком у data/feedback.jsonl
import { randomUUID } from 'node:crypto'
import { appendFile, mkdir } from 'node:fs/promises'
import { networkInterfaces } from 'node:os'
import path from 'node:path'

import { bodyParser } from '@koa/bodyparser'
import Koa from 'koa'
import serve from 'koa-static'

// 0.0.0.0 - усі мережеві інтерфейси: сайт відкривається й з інших пристроїв у мережі
const HOST = '0.0.0.0'
const PORT = 3000
// Абсолютні шляхи від каталогу проєкту: не залежать від того, звідки запущено сервер
const PUBLIC_DIR = path.join(import.meta.dirname, 'public')
const DATA_DIR = path.join(import.meta.dirname, 'data')
const FEEDBACK_FILE = path.join(DATA_DIR, 'feedback.jsonl')

// Правила перевірки полів форми
const LABELS = {
  name: "Ім'я",
  email: 'Email',
  subject: 'Тема',
  message: 'Повідомлення',
  phone: 'Телефон',
}
const REQUIRED = ['name', 'email', 'subject', 'message']
const MAX_LENGTH = { name: 100, email: 254, subject: 150, message: 2000, phone: 30 }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/ // щось@домен.зона без пробілів
const PHONE_PATTERN = /^[0-9+() -]+$/ // варіант 22: лише цифри, +, пробіли, дужки й дефіс

/* ===== Валідація ===== */

// Повертає { error } з поясненням для користувача або { data } з очищеними значеннями
function validateFeedback(body) {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return { error: "Тіло запиту має бути JSON-об'єктом." }
  }

  // phone необов'язковий: якщо його не надіслали, зберігаємо порожній рядок
  const fields = {
    name: body.name,
    email: body.email,
    subject: body.subject,
    message: body.message,
    phone: body.phone ?? '',
  }
  for (const [key, value] of Object.entries(fields)) {
    if (typeof value !== 'string') {
      return { error: `Поле «${LABELS[key]}» має бути рядком.` }
    }
  }

  const data = {}
  for (const [key, value] of Object.entries(fields)) {
    data[key] = value.trim()
  }
  for (const key of REQUIRED) {
    if (data[key] === '') {
      return { error: `Заповніть поле «${LABELS[key]}».` }
    }
  }
  if (!EMAIL_PATTERN.test(data.email)) {
    return { error: 'Вкажіть коректну email-адресу.' }
  }
  for (const [key, max] of Object.entries(MAX_LENGTH)) {
    if (data[key].length > max) {
      return { error: `Поле «${LABELS[key]}» задовге: не більше ${max} символів.` }
    }
  }
  if (data.phone !== '' && !PHONE_PATTERN.test(data.phone)) {
    return { error: 'Телефон може містити лише цифри, +, пробіли, дужки й дефіс.' }
  }
  return { data }
}

/* ===== Маршрут POST /api/contact ===== */

async function saveFeedback(ctx) {
  if (!ctx.is('application/json')) {
    ctx.status = 400
    ctx.body = { ok: false, error: 'Дані треба надсилати у форматі JSON.' }
    return
  }

  const { error, data } = validateFeedback(ctx.request.body)
  if (error) {
    ctx.status = 400
    ctx.body = { ok: false, error }
    return
  }

  // id і час створення задає сервер: значенням від браузера довіряти не можна
  const record = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    name: data.name,
    email: data.email,
    subject: data.subject,
    message: data.message,
    phone: data.phone,
  }

  try {
    await mkdir(DATA_DIR, { recursive: true })
    await appendFile(FEEDBACK_FILE, JSON.stringify(record) + '\n', 'utf8')
  } catch (err) {
    // Шлях і код помилки - лише в журнал сервера, браузер отримує загальну відповідь
    console.error('Не вдалося записати звернення у файл:', err)
    ctx.status = 500
    ctx.body = { ok: false, error: 'Не вдалося зберегти звернення. Спробуйте пізніше.' }
    return
  }

  ctx.status = 201
  ctx.body = { ok: true, message: 'Звернення збережено локально.', id: record.id }
}

/* ===== Застосунок Koa: проміжні обробники виконуються в порядку підключення ===== */

const app = new Koa()

// Помилки, що виникли вже під час передавання відповіді. Якщо клієнт закрив з'єднання,
// щойно отримав файл (так робить curl), це не збій сервера, і в журнал воно не потрапляє
app.on('error', (err) => {
  if (err.code !== 'ERR_STREAM_PREMATURE_CLOSE') console.error(err)
})

// 1. Журнал запитів: код відповіді відомий лише після всіх наступних обробників
app.use(async (ctx, next) => {
  const started = Date.now()
  await next()
  const ms = Date.now() - started
  console.log(`${ctx.method} ${ctx.url} ${ctx.status} - ${ms} мс, ${ctx.ip}`)
})

// 2. Помилки з наступних обробників (зламаний JSON, тіло понад 10 КБ, збій сервера)
//    перетворюються на JSON-відповідь
app.use(async (ctx, next) => {
  try {
    await next()
  } catch (err) {
    if (err.status >= 400 && err.status < 500) {
      ctx.status = err.status
      ctx.body = { ok: false, error: clientErrorMessage(err) }
    } else {
      console.error(err)
      ctx.status = 500
      ctx.body = { ok: false, error: 'Внутрішня помилка сервера.' }
    }
  }
})

// 3. Статичні файли з public/ для запитів GET і HEAD. koa-static не випускає шлях
//    за межі каталогу; якщо файла в public/ немає, запит іде далі
app.use(serve(PUBLIC_DIR))

// 4. Розбір JSON із тіла запиту, не більше 10 КБ
app.use(bodyParser({ enableTypes: ['json'], jsonLimit: '10kb' }))

// 5. Маршрутизація: один маршрут, тому окремий пакет-маршрутизатор не потрібен.
//    Запити, які ніхто не обробив, отримують від Koa 404 Not Found
app.use(async (ctx, next) => {
  if (ctx.method === 'POST' && ctx.path === '/api/contact') {
    await saveFeedback(ctx)
  } else {
    await next()
  }
})

function clientErrorMessage(err) {
  if (err.status === 413) return 'Запит більший за 10 КБ.'
  if (err instanceof SyntaxError) return 'Тіло запиту не є коректним JSON.'
  return 'Некоректний запит.'
}

// IPv4-адреси цього комп'ютера в локальній мережі, щоб не шукати їх у налаштуваннях
function lanAddresses() {
  return Object.values(networkInterfaces())
    .flat()
    .filter((item) => item.family === 'IPv4' && !item.internal)
    .map((item) => item.address)
}

const server = app.listen(PORT, HOST, () => {
  console.log(`Сервер працює: http://localhost:${PORT}`)
  for (const address of lanAddresses()) {
    console.log(`У локальній мережі: http://${address}:${PORT}`)
  }
  console.log('Зупинити сервер: Ctrl+C')
})

server.on('error', (err) => {
  const busy = err.code === 'EADDRINUSE'
  console.error(busy ? `Порт ${PORT} уже зайнятий іншою програмою.` : err)
  process.exitCode = 1
})
