import fs from 'node:fs/promises'
import path from 'node:path'

const POSTS_DIR = path.resolve(process.cwd(), 'content/posts')

function slugify(s) {
  return String(s)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80)
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (chunk) => (data += chunk))
    req.on('end', () => resolve(data))
    req.on('error', reject)
  })
}

function json(res, status, body) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json')
  res.end(JSON.stringify(body))
}

function escapeYaml(s) {
  if (s == null) return ''
  const str = String(s)
  if (/[:#&*!|>'"%@`\n]/.test(str) || /^\s|\s$/.test(str)) {
    return JSON.stringify(str)
  }
  return str
}

function buildMarkdown(post) {
  const fm = ['---']
  fm.push(`title: ${escapeYaml(post.title)}`)
  fm.push(`category: ${escapeYaml(post.category)}`)
  fm.push(`date: ${escapeYaml(post.date)}`)
  if (post.image) fm.push(`image: ${escapeYaml(post.image)}`)
  if (post.draft) fm.push('draft: true')
  if (Array.isArray(post.tags) && post.tags.length) {
    fm.push(`tags: [${post.tags.map((t) => escapeYaml(t)).join(', ')}]`)
  }
  if (Array.isArray(post.links) && post.links.length) {
    fm.push('links:')
    for (const l of post.links) {
      if (!l || !l.url) continue
      fm.push(`  - label: ${escapeYaml(l.label || l.url)}`)
      fm.push(`    url: ${escapeYaml(l.url)}`)
    }
  }
  if (post.excerpt) fm.push(`excerpt: ${escapeYaml(post.excerpt)}`)
  fm.push('---', '')
  return fm.join('\n') + (post.content || '') + '\n'
}

export default function adminApi({ token } = {}) {
  return {
    name: 'admin-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/__admin/')) return next()
        const provided = req.headers['x-admin-token']
        if (!token || provided !== token) return json(res, 401, { error: 'unauthorized' })

        try {
          await fs.mkdir(POSTS_DIR, { recursive: true })
          const url = new URL(req.url, 'http://x')

          if (url.pathname === '/__admin/save' && req.method === 'POST') {
            const body = JSON.parse((await readBody(req)) || '{}')
            const slug = slugify(body.slug || body.title || '')
            if (!slug) return json(res, 400, { error: 'missing slug/title' })
            if (!body.title) return json(res, 400, { error: 'missing title' })
            if (!body.category) return json(res, 400, { error: 'missing category' })
            const md = buildMarkdown({ ...body, date: body.date || new Date().toISOString().slice(0, 10) })
            const file = path.join(POSTS_DIR, `${slug}.md`)
            if (body.originalSlug && body.originalSlug !== slug) {
              const old = path.join(POSTS_DIR, `${body.originalSlug}.md`)
              await fs.rm(old, { force: true })
            }
            await fs.writeFile(file, md, 'utf8')
            return json(res, 200, { slug })
          }

          if (url.pathname === '/__admin/delete' && req.method === 'POST') {
            const body = JSON.parse((await readBody(req)) || '{}')
            const slug = slugify(body.slug || '')
            if (!slug) return json(res, 400, { error: 'missing slug' })
            await fs.rm(path.join(POSTS_DIR, `${slug}.md`), { force: true })
            return json(res, 200, { slug })
          }

          if (url.pathname === '/__admin/list' && req.method === 'GET') {
            const files = await fs.readdir(POSTS_DIR)
            return json(res, 200, { files: files.filter((f) => f.endsWith('.md')) })
          }

          return json(res, 404, { error: 'not found' })
        } catch (err) {
          return json(res, 500, { error: String(err && err.message ? err.message : err) })
        }
      })
    },
  }
}
