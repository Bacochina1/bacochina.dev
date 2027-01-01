import { GameIcon } from './GameIcon.jsx'
import React from 'react'
function DesignWindow({ children: children, completed: completed, hits: hits }) {
  if (completed) return <div className={`try-design`}>{children}</div>
  let r = !children
  return (
    <span
      className={`artboard` + (r ? ` sample` : ``)}
      data-text={r ? void 0 : !!hits[0]}
      data-size={r ? void 0 : !!hits[1]}
    >
      <span className={`design-tools`} aria-hidden={`true`}>
        <svg viewBox={`0 0 16 46`} fill={`currentColor`} shapeRendering={`crispEdges`}>
          <path d={`M3 1v13l4-4 3 5 2-1-3-5h5z`} />
          <path d={`M2 20h12v4h-2v-2H9v8h2v2H5v-2h2v-8H4v2H2z`} />
          <path fillRule={`evenodd`} d={`M2 36h12v10H2zm2 2v6h8v-6z`} />
        </svg>
      </span>
      <span className={`design-canvas`}>
        <span className={`design-box`}>
          {r ? (
            <span className={`button-sample`}>
              <i />
              <i />
            </span>
          ) : (
            children
          )}
          <i aria-hidden={`true`} />
          <i aria-hidden={`true`} />
          <i aria-hidden={`true`} />
          <i aria-hidden={`true`} />
          {r && <GameIcon name={`cursor`} size={24} />}
        </span>
      </span>
      <span className={`design-colors`} aria-hidden={`true`} data-picked={r || !!hits[2]}>
        {[0, 1, 2].map((e) => (
          <i data-filled={r ? void 0 : !!hits[e]} key={e} />
        ))}
      </span>
    </span>
  )
}
export { DesignWindow }
