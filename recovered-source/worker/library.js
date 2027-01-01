// The two demo titles have fixed stock. A lookup never reserves a copy.
const copies = { moon: 1, sun: 0 }

export function availability(method, id) {
  if (!Object.hasOwn(copies, id)) return new Response(null, { status: 404 })
  if (method !== 'GET') return new Response(null, { status: 405, headers: { Allow: 'GET' } })
  return Response.json({ id, copies: copies[id] }, { headers: { 'Cache-Control': 'no-store' } })
}
