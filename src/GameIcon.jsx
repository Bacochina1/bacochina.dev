import React from 'react'
import mailIcon0 from './mail-0.webp?inline'
import mailIcon1 from './mail-1.webp?inline'
import mailIcon2 from './mail-2.webp?inline'
var mail = {
  ticket: mailIcon0,
  bot: mailIcon1,
  workflow: mailIcon2,
}
var palette = {
  d: `#162e27`,
  k: `#705033`,
  o: `#cb6a1d`,
  a: `#f89728`,
  y: `#ffd84c`,
  w: `#fff0ac`,
  i: `#fffdf0`,
  t: `#e3ad69`,
  m: `#a72c28`,
  r: `#ef4d32`,
  p: `#ff9160`,
  f: `#147248`,
  g: `#56b741`,
  l: `#b4eb6b`,
  b: `#4183ba`,
  s: `#81cce8`,
  h: `#cbf5ff`,
}
var icons = {
  link: `
............ddddd...
...........dwwwwwd..
..........dwyyaaawd.
.........dwydkddaawk
........dwak...dyaak
.......dwyak...daayk
.......dyaak..daayk.
.......dyaa.ddaayk..
.......dk..dhaayk...
.....dddddhsdkdk....
....dhhhshbd.dd.....
...dhssdhbd..dk.....
..dhsbd.db.ddak.....
.dhsbd...daayk......
.dhsbd...daak.......
.dhsbbdddak.........
..dhssbbbk..........
...dbbbbk...........
....dddd............`,
  photo: `
..dddddddddddddddd..
.diiiiiiiiiiiiiiiid.
.disbbbbbbbbbbbbbid.
.disssssssswwwsssid.
.dissssssswyaywssid.
.disshhssswayawssid.
.disssssssswwwsssid.
.dishhffsssssfffsid.
.dishfglfsshfglffid.
.disfglllfhfglgffid.
.difgglglgfgfgffiid.
.difgggfffggfffffid.
.diffffffffffffffid.
.diiiiiiiiiiiiiiiid.
.dwwwwwwwwwwwwwwwwd.
..dddddddddddddddd`,
  type: `
..dddddddddddddddd..
..dwwwwwwwwwwwwwwd..
..dwyyyyyyyyyyyytd..
..dyadddyaatdddttd..
..dtd..dyaatd..dtd..
..ddd..dyaatd..ddd..
.......dyaatd.......
.......dyaatd.......
.......dyaatd.......
.......dyaatd.......
.......dyaatd.......
.......dyaatd.......
.....dddyaatddd.....
.....dtyyaaaatd.....
.....dttttttttd.....
.....dddddddddd`,
  cursor: `
....dd..............
....did.............
....diid............
....dihid...........
....dihhid..........
....dihhhid.........
....dihhhhid........
....dihhhhhid.......
....dihhhhhhid......
....dihhhhhhhid.....
....dihhhhsddddd....
....dihdihsd........
....did.dihsd.......
....dd..dihsd.......
.........dihsd......
.........dihsd......
..........dsd.......
...........d........`,
  size: `
.........dd.........
........dyyd........
.......dyyyyd.......
......dyyyyyyd......
.....ddddyydddd.....
........dyyd........
........dyyd........
........dyyd........
........dyyd........
........dyyd........
........dyyd........
.....ddddyydddd.....
......dyyaaaad......
.......dyaaad.......
........daad........
.........dd.........`,
  shelf: `
...ddd...dddd.dddd..
..dpppd.dhhhdwyyyd..
..drrrd.dsssdwyyyd..
..dwwwdddddddwwwwd..
..dmmmdlgsssdwaaad..
..drrrdgfsssdwaaad..
..drrrdgfsssdwaaad..
..drrrdgfsssdwaaad..
..drrrdgfsssdwaaad..
..dmmmdgfbbbdwoood..
..dwwwdwwhhhdwwwwd..
..drrrdgfbbbdwoood..
.dddddddddddddddddd.
.dttttttttttttttttd.
.dkkkkkkkkkkkkkkkkd.
..dddddddddddddddd`,
  database: `
......dddddddd......
....ddhhhhhhhhdd....
...dhhssssssssshd...
..dhssbbbbbbbbsssd..
..dhssssssssssssbd..
..dbddhhhhhhhhddbd..
..dhsbddddddddbsbd..
..dhssbbbbbbbbbwwd..
..dbdhssssssssdbbd..
..dhsddddddddddbbd..
..dhssbbbbbbbbbyyd..
..dbdhssssssssdbbd..
..dhsddddddddddbbd..
..dhssbbbbbbbbbyyd..
..dbdhssssssssdbbd..
...dbbddhhhhddbbd...
....ddbbbbbbbbdd....
......dddddddd......`,
  quote: `
...ddddddddddd......
...diiiiiiiiwyd.....
...diwwwwwwwyoad....
...diwwwwwwwkaood...
...diwwwwwwwkkkkd...
...diwwwddwwwwwtd...
...diwddddddwwwtd...
...diwdwwwwwwwwtd...
...diwddddddwwwtd...
...diwwwwwwdwwwtd...
...diwddddddwwwtd...
...diwwwddwwwwwtd...
...diwwwwwwwwwwtd...
...diwbbbbbbbwwtd...
...diwwwwwwwwwwtd...
...diwbbbbbwwwwtd...
...dwwwwwwwwwwwtd...
...dddddddddddddd...`,
  check: `
...............ddd
..............dild
.............dilggd
............dilggfd
...........dilggfd
..........dilggfd
..ddd....dilggfd
.dildd..dilggfd
dilggdddilggfd
dlggggdilggfd
.dggggllggfd
..dfgggggfd
...dfgggfd
....dfgfd
.....ddd`,
  moon: `
.......ddddd
.....ddihhd
....dihhhd......y
...dihhhd......ywy
..dihhhsd.......y
..dhhhsbd
.dihhhsbd....y
.dihhssbd...ywy
.dihhssbd....y
.dihhsssbd
.dhhhsssbdd......dd
..dhhhssssbddddddsd
..dhhhhssssssssssd
...dhhsssshssssbbd
....dssshhssbbbbd
.....ddssbbbbbdd
.......ddddddd`,
  sun: `
.........dd
........dyyd
..ddd...dyyd...ddd
..dyyd...dd...dyyd
..dydd..dddd..ddyd
...d..ddwyyydd..d
.....dwwiwwyyyd
.....dwiwwyyyyd
.dd.dwwyyyyyyyad.dd
dyydwyyyyyyyyyaadyyd
dyydyyyyyyyyyyaadyyd
.dd.dyyyyyyaaaad.dd
.....dyyyaaaaad
.....dayaaaaoad
...d..ddaaaodd..d
..dydd..dddd..ddyd
..dyyd...dd...dyyd
..ddd...dyyd...ddd
........dyyd
.........dd`,
  book: `
..dddd........dddd
..diwwddd..dddwwid
.ddiiiiwwddwwiiiidd
dgdiiiiiitdiiiiiidgd
dgdiiiiiitdiiiiiidgd
dgdittiiitdiiittidgd
dgdiiittiidittiiidgd
dgdiiiiiiidiiiiiidgd
dgdittiiitdiiittidgd
dgdiiittiidittiiidgd
dgdiiiiiiidiiiiiidgd
dgdwwwiiiidiiiwwwdgd
dgddddwwwtdwwwddddgd
dfggggdddttdddggggfd
dddddfgggddgggfddddd
.....ddddggdddd
.........dd`,
  palette: `
.......ddddddd
.....ddwiwwwwtdd
....dwiwwwwwwwttd
...dwiwwrrwwbbwtdd
..dwiiwprmwsbbbwtd
..diwwwrrmwsbbwttd
.dwiwwwwwwwwwwttd
.diiyywwwwwttddd
.diwyyawwwttd
.dwwyyaawwttd
.dwwwwwwwwwtd
.dwwwgggwwwwtd
..dwlgggwwddwtd
..dtwggfwd..dwd
...dtwwwwd..dtd
....dttwwtddttd
.....ddtttttdd
.......ddddd`,
  search: `
.....dddddd
...ddihhhhsdd
..dihhhhsssssdd
.dihhiihhhsssbd
.dhhiiihhhhssbd
dihhiihhhhsssbbd
dihhihhhhsssssbd
dihhhhhhsssssbbd
dhhhhhhsssssbbbd
.dhhsssssssbbbdd
.dhssssssbbbbdkdd
..dsssbbbbbbdtyadd
...ddbbbbbbddtyyad
.....dddddd..doayad
..............doayad
...............dooad
................dod
.................d`,
  pen: `
.............ddd
............dpppd
...........dipprrd
..........dipprrmmd
.........dihdrrmmd
........dyihhdmmd
.......dyydihhdd
......dwyaydhhd
.....dwyyayadd
....dwyyayoad
...dwyyayoad
..dwyyayoad
..dwwayoad
..diwdooad
.dwiwwdod
.dtiwwdd
.dddttd
ddddd
dd`,
  reset: `
.......dddddd
.....ddihhhhhdd
....dihhhssssssd
...dihhsssbbssssd
..dihhssddddbbsssd
..dhhsdd....ddbssd
..dhhsd.......dbssd
dddhhsdddd....dbssd
dihhhhsssd....dbssd
.dhhssssd.....dbssd
..dhsssd......dbssd
...dssd......dbssd
....dd......dbhhbd
...........dbhhssd
......dddddbhhssd
.....dihhhhhhbbd
.....dshhhhssdd
......ddddddd`,
  arrow: `
.........ddd
.........diwd
.........diyyd
.........diyyad
.dddddddddiwyyad
diwwwwwwwwwwwyyad
diyyyyyyyyyyyyyyad
dyyyyyyyyyyyyyyyyad
daaaaaaaaaayyyyyyad
doooooooaayyyyyyad
.dddddddddayyyyad
.........dayyyad
.........dayyad
.........dayad
.........daad
.........ddd`,
  close: `
..wwww........wwww
.wddddw......wddddw
.wdddddw....wdddddw
.wddddddw..wddddddw
..wddddddwwddddddw
...wddddddddddddw
....wddddddddddw
.....wddddddddw
......wddddddw
......wddddddw
.....wddddddddw
....wddddddddddw
...wddddddddddddw
..wddddddwwddddddw
.wddddddw..wddddddw
.wdddddw....wdddddw
.wddddw......wddddw
..wwww........wwww`,
  star: `
.........dd
........diwd
........diwd
.......diwyyd
.......diwyyd
......diwyyyad
.ddddddiwwyyaaddddd
diwwwwwiwwyyyyyyyaad
dwiwwiwwyyyyyyyyyaad
.dwwiwwyyyyyyyyyaad
..dwwwwyyyyyyyyaad
...dwwyyyyyyyyaad
....dyyyyyyyyoad
....dyyyyyyyaaad
....dyyyyaayyyad
...dyyyaaddayyyad
...dyaadd..ddaaad
...dadd......ddad
...dd..........dd`,
}
function pixels(e) {
  let t = e.trim().split(`
`),
    n = Math.floor((20 - t.length) / 2),
    r = {}
  t.forEach((e, t) => {
    for (let i of e.matchAll(/([a-z])\1*/g)) {
      let e = i[1],
        a = i[0].length
      r[e] = (r[e] || ``) + `M${i.index} ${t + n}h${a}v1h-${a}z`
    }
  })
  return Object.entries(r).map(([e, t]) => <path fill={palette[e]} d={t} key={e} />)
}
var iconPixels = Object.fromEntries(Object.entries(icons).map(([e, t]) => [e, pixels(t)]))
function GameIcon({ name: name, size = 22, shadow = !1 }) {
  return shadow && mail[name] ? (
    <span
      className={`game-icon icon-shadow`}
      style={{
        '--shape': `url(` + mail[name] + `)`,
      }}
    />
  ) : mail[name] ? (
    <img
      aria-hidden={`true`}
      draggable={`false`}
      alt={``}
      className={`game-icon icon-` + name}
      width={size}
      height={size}
      src={mail[name]}
    />
  ) : (
    <svg
      className={shadow ? `game-icon icon-shadow` : `game-icon icon-` + name}
      width={size}
      height={size}
      viewBox={`0 0 20 20`}
      shapeRendering={`crispEdges`}
      aria-hidden={`true`}
      focusable={`false`}
    >
      {iconPixels[name]}
    </svg>
  )
}
export { GameIcon }
