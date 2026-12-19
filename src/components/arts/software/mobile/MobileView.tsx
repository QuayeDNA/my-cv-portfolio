/** Static DOM drawing for the mobile scene. Every moving node carries data-r for paint.ts. */
export function MobileView() {
  return (
    <div className="wi-mob">
      <div className="wi-mob-phonewrap">
        <div className="wi-mob-phone" data-r="phone">
          <span className="wi-mob-notch" />
          <div className="wi-mob-screen">
            <div className="wi-mob-head">
              <b>For you</b>
              <i />
            </div>

            <div className="wi-mob-card wi-mob-card--a" data-r="card0">
              <span className="wi-mob-num">01</span>
              <b>BLOOM</b>
              <span className="wi-mob-sub">step one</span>
              <i className="wi-mob-orb" />
              <div className="wi-mob-tint wi-mob-tint--yes" data-r="yes"><b>YES</b></div>
            </div>
            <div className="wi-mob-card wi-mob-card--b" data-r="card1">
              <span className="wi-mob-num">02</span>
              <b>DRIFT</b>
              <span className="wi-mob-sub">step two</span>
              <i className="wi-mob-orb" />
              <div className="wi-mob-tint wi-mob-tint--no" data-r="no"><b>SKIP</b></div>
            </div>
            <div className="wi-mob-card wi-mob-card--c" data-r="card2">
              <span className="wi-mob-num">03</span>
              <b>PULSE</b>
              <span className="wi-mob-sub">step three</span>
              <i className="wi-mob-orb" />
            </div>

            <div className="wi-mob-sheet" data-r="sheet">
              <i className="wi-mob-grab" />
              <b>Final step</b>
              <span>Three picks, one tap.</span>
              <div className="wi-mob-btn" data-r="btn">
                <span>Start</span>
                <i className="wi-mob-ripple" data-r="ripple" />
              </div>
            </div>

            <div className="wi-mob-touch" data-r="touch" />
          </div>
        </div>
      </div>
      <span className="wi-mob-anno wi-mob-anno--swipe" data-r="annoSwipe">swipe →</span>
      <span className="wi-mob-anno wi-mob-anno--tap" data-r="annoTap">tap</span>
    </div>
  )
}
