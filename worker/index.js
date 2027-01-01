import { budgetAfter, chat } from './chat.js'
import { availability } from './library.js'
import { DurableObject } from 'cloudflare:workers'
var ChatBudget = class extends DurableObject {
  static {}
  reserve(units2) {
    const day = new Date().toISOString().slice(0, 10)
    const store = this.ctx.storage.kv
    const next = budgetAfter(store.get('usage'), day, units2)
    if (!next) return null
    store.put('usage', next)
    return day
  }
  refund(day, units2) {
    const store = this.ctx.storage.kv
    const entry = store.get('usage')
    if (entry?.day === day && units2 > 0 && units2 <= entry.used)
      store.put('usage', {
        day,
        used: entry.used - units2,
      })
  }
}
var index_default = {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/chat') return chat(request, env, ctx)
    if (pathname.startsWith('/api/library/'))
      return availability(request.method, pathname.slice('/api/library/'.length))
    if (pathname.startsWith('/api/'))
      return new Response(null, {
        status: 404,
      })
    return env.ASSETS.fetch(request)
  },
}
export { ChatBudget }
export default index_default
