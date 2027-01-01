// Preserve the canonical keys for collision geometry, lighting and cache eviction.
// The generator and the public inventory share this exact list with the player.
const layers = {
  covers: ['ux-lit', 'front-lit', 'lakeside-lit', 'shop-lit'],
  worlds: [
    'ux-far', 'ux-mid', 'ux-near',
    'front-far', 'front-mid', 'front-near',
    'lakeside-far', 'shop-far',
  ],
  street: ['twilight'],
  items: ['sketch'],
  hero: ['far', 'mid', 'near', 'mobile'],
}

export const mobileArt = Object.create(null)
export const mobileThumbs = Object.create(null)
for (const [dir, names] of Object.entries(layers)) {
  for (const name of names) {
    const file = dir === 'hero' ? 'hero-' + name : name
    const source = 'art/' + dir + '/' + name + '.webp'
    mobileArt[source] = 'art/mobile/' + file + '.webp'
    if (dir === 'worlds' && name.endsWith('-far')) mobileThumbs[source] = 'art/mobile/thumb-' + file + '.webp'
  }
}
