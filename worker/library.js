import { record } from '../src/catalog.js'
function availability(method, id) {
  if (id !== record.id)
    return new Response(null, {
      status: 404,
    })
  if (method !== 'GET')
    return new Response(null, {
      status: 405,
      headers: {
        Allow: 'GET',
      },
    })
  return Response.json(record, {
    headers: {
      'Cache-Control': 'no-store',
    },
  })
}
export { availability }
