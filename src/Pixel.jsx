import React from 'react'
function Pixel({ icon = `pad` }) {
  let t = icon === `hand`
  return (
    <svg
      className={`pixel pixel-` + icon}
      width={`28`}
      height={`24`}
      viewBox={`0 0 28 24`}
      shapeRendering={`crispEdges`}
      aria-hidden={`true`}
      focusable={`false`}
    >
      {t ? (
        <>
          <path
            className={`tap-rays`}
            fill={`#cf7224`}
            d={`M9 0h2v4H9zM1 3h2v2h2v2H3V5H1zm14 2h2V3h2v2h-2v2h-2zM0 10h5v2H0z`}
          />
          <path fill={`#102f28`} d={`M7 6h6v4h4v1h4v2h3v7h-2v2h-2v2H9v-2H7v-2H5v-2H3v-2H1v-4h5v1h1z`} />
          <path
            fill={`#ffe8b5`}
            d={`M9 8h2v8h2v-4h2v4h2v-3h2v4h2v-2h1v4h-2v2h-2v1h-8v-2H8v-2H6v-2H4v-2h1v1h2v2h2z`}
          />
          <path fill={`#db9149`} d={`M10 20h10v1h-2v1h-8zM20 17h2v2h-2z`} />
          <path fill={`#fff`} d={`M9 8h2v4H9z`} />
        </>
      ) : (
        <>
          <path
            fill={`#0c211c`}
            d={`M4 3h6v2h8V3h6v2h2v4h2v12h-2v2h-5v-2h-2v-2H9v2H7v2H2v-2H0V9h2V5h2z`}
          />
          <path fill={`#fff3cc`} d={`M4 5h6v2h8V5h6v4h2v12h-4v-2h-2v-2H8v2H6v2H2V9h2z`} />
          <path
            fill={`#9cbbaa`}
            d={`M2 15h2v3h2v-1h2v2H6v2H2zm6 0h12v2H8zm12 2h2v1h2v-3h2v6h-4v-2h-2z`}
          />
          <path fill={`#15382d`} d={`M6 8h2v2h2v2H8v2H6v-2H4v-2h2zM12 12h4v2h-4z`} />
          <path fill={`#f19c24`} d={`M18 11h3v3h-3z`} />
          <path className={`pixel-key`} fill={`#c15232`} d={`M21 8h3v3h-3z`} />
          <path fill={`#fff`} d={`M4 5h6v2H4zm14 0h6v2h-6z`} />
        </>
      )}
    </svg>
  )
}
export { Pixel }
