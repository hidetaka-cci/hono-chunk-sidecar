import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.get('/time', (c) => {
  return c.json({ time: new Date().toISOString() })
})

app.get('/reiwa', (c) => {
  const year = new Date().getFullYear() - 2018
  return c.json({ era: '令和', year, label: `令和${year}年` })
})

export default app
// x
