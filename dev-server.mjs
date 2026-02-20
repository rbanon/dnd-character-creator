import { createServer } from 'vite'

async function start() {
  const server = await createServer({
    configFile: 'vite.config.ts'
  })
  await server.listen()
  server.printUrls()
}

start().catch(err => {
  console.error(err)
  process.exit(1)
})
