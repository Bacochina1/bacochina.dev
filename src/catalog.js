const record = {
  id: 'moon',
  copies: 1,
}
async function checkAvailability(signal) {
  if (!window.__BAC_ASSETS__ && location.protocol !== 'file:')
    try {
      let t = await fetch('/api/library/' + record.id, {
        credentials: 'omit',
        signal,
        cache: 'no-store',
      })
      if (t.ok) {
        let e = await t.json()
        if (e.id === record.id && Number.isSafeInteger(e.copies) && e.copies >= 0) return e
      }
    } catch {}
  return record
}
export { checkAvailability, record }
