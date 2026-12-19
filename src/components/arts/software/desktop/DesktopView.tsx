const ROWS = [
  { name: 'Row 01', amt: '2,400', flag: false },
  { name: 'Row 02', amt: '1,860', flag: false },
  { name: 'Row 03', amt: '3,120', flag: false },
  { name: 'Row 04', amt: '4,200', flag: true },
  { name: 'Row 05', amt: '1,650', flag: false },
  { name: 'Row 06', amt: '2,050', flag: false },
]

const STAGES = ['Parsing', 'Matching', 'Checking']

/** Static DOM drawing for the desktop-tool scene. Moving nodes carry data-r for paint.ts. */
export function DesktopView() {
  return (
    <div className="wi-desk">
      <aside className="wi-desk-side">
        <b className="wi-desk-logo">L</b>
        <i className="wi-desk-ico is-on" />
        <i className="wi-desk-ico" />
        <i className="wi-desk-ico" />
        <span className="wi-desk-ver">v2</span>
      </aside>

      <div className="wi-desk-main">
        <div className="wi-desk-top">
          <b>Ledger tool</b>
          <span className="wi-desk-crumb">files / 2026</span>
          <span className="wi-desk-badge" data-r="badge"><i />Report ready</span>
        </div>

        <div className="wi-desk-row">
          <div className="wi-desk-drop" data-r="drop">
            <span className="wi-desk-dropnote" data-r="dropText">
              <b>Drop files here</b>
              <small>PDF or spreadsheet</small>
            </span>
            <div className="wi-desk-chip wi-desk-chip--pdf" data-r="chip0">
              <b>PDF</b>
              <span>statement.pdf</span>
            </div>
            <div className="wi-desk-chip wi-desk-chip--xls" data-r="chip1">
              <b>XLS</b>
              <span>ledger.xlsx</span>
            </div>
          </div>

          <div className="wi-desk-prog">
            <div className="wi-desk-prow">
              <span className="wi-desk-stagename" data-r="stage">{STAGES[0]}</span>
              <span className="wi-desk-pct" data-r="pct">0%</span>
            </div>
            <div className="wi-desk-bar"><i data-r="fill" /></div>
            <div className="wi-desk-stages">
              <span data-r="st0">{STAGES[0]}</span>
              <span data-r="st1">{STAGES[1]}</span>
              <span data-r="st2">{STAGES[2]}</span>
            </div>
            <div className="wi-desk-counts">
              <span className="wi-desk-cnt wi-desk-cnt--ok"><i>✓</i>matched <b data-r="ok">0</b></span>
              <span className="wi-desk-cnt wi-desk-cnt--flag"><i>!</i>unmatched <b data-r="bad">0</b></span>
            </div>
          </div>
        </div>

        <div className="wi-desk-table">
          {ROWS.map((row, i) => (
            <div key={row.name} className="wi-desk-trow" data-r={`row${i}`}>
              <span>{row.name}</span>
              <span className="wi-desk-amt">{row.amt}</span>
              <i className={row.flag ? 'wi-desk-st wi-desk-st--flag' : 'wi-desk-st wi-desk-st--ok'}>{row.flag ? '!' : '✓'}</i>
            </div>
          ))}
          <div className="wi-desk-trow wi-desk-trow--total" data-r="totalRow">
            <span>Total</span>
            <span className="wi-desk-amt" data-r="total">$0</span>
            <i />
          </div>
        </div>

        <div className="wi-desk-foot">
          <div className="wi-desk-outs">
            <span className="wi-desk-out" data-r="out0">.xlsx</span>
            <span className="wi-desk-out" data-r="out1">.pdf</span>
          </div>
          <div className="wi-desk-export" data-r="export">Export</div>
        </div>
      </div>
    </div>
  )
}
