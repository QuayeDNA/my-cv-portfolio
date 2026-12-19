/** Static DOM drawing for the web scene. Every moving node carries data-r for paint.ts. */
export function WebView() {
  return (
    <>
      <div className="wi-web-code" data-r="code">
        <div className="wi-web-cbar">
          <span className="wi-web-cdots"><b /><b /><b /></span>
          <span className="wi-web-cname">hero.tsx</span>
          <i className="wi-web-reload" data-r="reload" />
        </div>
        <div className="wi-web-lines">
          <span className="wi-web-ln" data-r="line0"><i>01</i><code>import {'{ gsap }'} from "gsap"</code></span>
          <span className="wi-web-ln" data-r="line1"><i>02</i><code>const tl = gsap.timeline()</code></span>
          <span className="wi-web-ln" data-r="line2"><i>03</i><code>tl.from(".hero", {'{ y: 60 }'})</code></span>
          <span className="wi-web-ln" data-r="line3"><i>04</i><code>{'tl.from(".cards", { y: 40, stagger: 0.1 })'}</code></span>
          <span className="wi-web-ln wi-web-ln--hot" data-r="line4">
            <em className="wi-web-hl" data-r="hi" />
            <i>05</i>
            <code>{'whileHover(card, { lift: true })'}</code>
          </span>
          <span className="wi-web-ln wi-web-ln--ship" data-r="ship"><i>06</i><code>ship("v1.0")</code></span>
          <b className="wi-web-caret" data-r="caret">▍</b>
        </div>
      </div>

      <div className="wi-web-prev" data-r="prev">
        <div className="wi-web-scroll" data-r="scroll">
          <nav className="wi-web-nav" data-r="nav">
            <b>NOVA</b>
            <span>Work</span>
            <span>About</span>
            <i />
          </nav>
          <div className="wi-web-hero">
            <span className="wi-web-eyebrow">STUDIO / 2026</span>
            <h3 className="wi-web-mask">
              <span data-r="headIn">
                MAKE IT
                <br />
                MOVE
              </span>
            </h3>
          </div>
          <div className="wi-web-cards">
            <div className="wi-web-card wi-web-card--a" data-r="card0"><b>Motion</b><span>systems</span></div>
            <div className="wi-web-card wi-web-card--b" data-r="card1"><b>Interface</b><span>craft</span></div>
            <div className="wi-web-card wi-web-card--c" data-r="card2"><b>Prototype</b><span>speed</span></div>
          </div>
          <div className="wi-web-band" data-r="parallax">
            <b>GSAP</b>
            <span>timelines · scroll · hover</span>
          </div>
          <div className="wi-web-rows">
            <p>Fast pages with real motion.</p>
            <p>Built in React, shipped with care.</p>
          </div>
        </div>
        <div className="wi-web-cursor" data-r="cursor">
          <svg viewBox="0 0 16 20" aria-hidden="true" focusable="false">
            <path d="M1 1 L1 16 L5 12 L8 19 L11 17.5 L8 11 L14 11 Z" fill="#1d1500" stroke="#f6e7b5" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </>
  )
}
