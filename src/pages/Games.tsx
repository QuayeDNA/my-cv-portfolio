import type { ReactNode } from 'react'
import '@/styles/games.css'

const PLAYGROUND = 'https://dna-playground.vercel.app'
const ASSETS = {
  irregularEnvironment: 'https://raw.githubusercontent.com/QuayeDNA/Dave-s-Component-Playground/main/public/assets/irregular/environments/hexagon-archive.webp',
  irregularVoid: 'https://raw.githubusercontent.com/QuayeDNA/Dave-s-Component-Playground/main/public/assets/irregular/environments/void-core.webp',
  irregularCharacter: 'https://raw.githubusercontent.com/QuayeDNA/Dave-s-Component-Playground/main/public/assets/irregular/characters/hexa.webp',
  abodeTema: 'https://raw.githubusercontent.com/QuayeDNA/Dave-s-Component-Playground/main/public/abode/concept-tema.png',
}

function ProjectLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="games-link" href={href} target="_blank" rel="noopener noreferrer">{children}<span className="games-arrow" aria-hidden="true">↗</span></a>
}

function IrregularArtwork() {
  return (
    <div className="games-irr-art" aria-label="IRREGULAR environment and character concept artwork">
      <img className="games-irr-world" src={ASSETS.irregularEnvironment} alt="The Hexagon Archive environment from IRREGULAR" />
      <img className="games-irr-void" src={ASSETS.irregularVoid} alt="The Void Core environment from IRREGULAR" loading="lazy" />
      <div className="games-irr-character-wrap"><img className="games-irr-character" src={ASSETS.irregularCharacter} alt="Hexa, the protagonist of IRREGULAR" loading="lazy" /></div>
      <span className="games-art-index">WORLD STUDY / 01</span>
      <span className="games-art-caption">THE SHAPE OF BELONGING</span>
    </div>
  )
}

function AbodeArtwork() {
  return (
    <div className="games-abode-art">
      <img src={ASSETS.abodeTema} alt="Tema industrial district concept art for The Long Road Home" loading="lazy" />
      <span className="games-art-index">FIELD STUDY / GHANA</span>
      <span className="games-abode-stamp">ABƆDE</span>
    </div>
  )
}

function GoldIronArtwork() {
  return (
    <div className="games-gold-art" aria-label="Gold and Iron historical setting concept artwork">
      <img
        className="games-gold-city"
        src="https://raw.githubusercontent.com/QuayeDNA/Dave-s-Component-Playground/main/public/assets/gold-and-iron/ancient-city-dawn.png"
        alt="Ancient city at dawn, concept artwork for Gold and Iron"
      />
      <img
        className="games-gold-village"
        src="https://raw.githubusercontent.com/QuayeDNA/Dave-s-Component-Playground/main/public/assets/gold-and-iron/coastal-village.png"
        alt="Coastal village at sunset, concept artwork for Gold and Iron"
        loading="lazy"
      />
      <span className="games-gold-art-label">THE GOLD COAST / TWO WORLDS</span>
    </div>
  )
}

export function Games() {
  return (
    <section id="games" className="pg on games-page">
      <div className="games-shell">
        <header className="games-intro">
          <div className="games-intro-main">
            <p className="games-overline">DNA-STUDIOS <span>/</span> GAME DEVELOPMENT</p>
            <h1>Worlds in<br /><em>the making.</em></h1>
            <p className="games-intro-copy">Original game projects, each with its own world, rules and visual language.</p>
          </div>
          <div className="games-intro-aside">
            <span className="games-aside-number">03</span><span className="games-aside-label">ORIGINAL WORLDS</span>
            <span className="games-aside-line" /><span className="games-aside-note">Plus the systems<br />built around play.</span>
          </div>
        </header>

        <section className="games-featured" aria-labelledby="irregular-title">
          <div className="games-featured-copy">
            <div className="games-project-meta"><span>01 / ORIGINAL GAME</span><span className="games-status"><i /> IN IDEATION</span></div>
            <h2 id="irregular-title">IRREGULAR</h2>
            <p className="games-project-kind">TOP-DOWN 2D <b>·</b> HIGH-DETAIL PIXEL ART</p>
            <p className="games-project-description">A world built on perfect shapes begins to fracture. As Hexa, the search for a taken family opens onto a deeper question about order, belonging and everything the old world chose to leave outside.</p>
            <div className="games-project-details">
              <div><span>WORLD</span><strong>Five territories</strong></div><div><span>CAMERA</span><strong>Top-down</strong></div><div><span>ART DIRECTION</span><strong>Pixel art</strong></div>
            </div>
            <ProjectLink href={`${PLAYGROUND}/games/irregular`}>Explore the design bible</ProjectLink>
          </div>
          <IrregularArtwork />
        </section>

        <section className="games-section" aria-labelledby="other-worlds-title">
          <div className="games-section-heading">
            <div><p className="games-overline">02 / THE OTHER WORLDS</p><h2 id="other-worlds-title">Different histories.<br /><em>Different stakes.</em></h2></div>
            <p>Two more original concepts, each developed around a distinct setting and point of view.</p>
          </div>
          <div className="games-project-grid">
            <article className="games-project-card games-abode-card">
              <AbodeArtwork />
              <div className="games-card-copy">
                <div className="games-project-meta"><span>02 / SURVIVAL NARRATIVE</span><span className="games-status"><i /> IN IDEATION</span></div>
                <p className="games-card-kicker">ABƆDE <span>— HOMELAND</span></p>
                <h3>The Long<br />Road Home.</h3>
                <p>A retired colonel, a collapsed country, and two children somewhere in the wreckage. Survival was never the mission — family was.</p>
                <div className="games-card-foot"><span>NEAR-FUTURE GHANA · 2D SURVIVAL</span><ProjectLink href={`${PLAYGROUND}/games/abode`}>Read the game bible</ProjectLink></div>
              </div>
            </article>
            <article className="games-project-card games-gold-card">
              <GoldIronArtwork />
              <div className="games-card-copy">
                <div className="games-project-meta"><span>03 / HISTORICAL ACTION</span><span className="games-status"><i /> IN IDEATION</span></div>
                <p className="games-card-kicker">A THREE-PART SAGA</p>
                <h3>Gold <span>&</span><br />Iron.</h3>
                <p>A warrior betrayed before the fight began. Taken from his family, he breaks free — not simply to survive, but to burn a path back to everyone he loves.</p>
                <div className="games-card-foot"><span>GOLD COAST · 1700s–1800s</span><ProjectLink href={`${PLAYGROUND}/games/gold-and-iron`}>Read the chronicle</ProjectLink></div>
              </div>
            </article>
          </div>
        </section>

        <section className="games-platform" aria-labelledby="gamehub-title">
          <div className="games-platform-mark" aria-hidden="true"><span /><span /><span /><b /></div>
          <div className="games-platform-copy">
            <p className="games-overline">A SEPARATE PROJECT / PLATFORM</p><h2 id="gamehub-title">GameHub</h2>
            <p>A mobile-first hub that connects players to free games from external providers. The games are supplied by their publishers; GameHub brings discovery and access into one place.</p>
          </div>
          <ProjectLink href="https://gamehub-mobile.vercel.app/">Visit GameHub</ProjectLink>
        </section>

        <section className="games-ui-section" aria-labelledby="games-ui-title">
          <div className="games-ui-copy">
            <p className="games-overline">INTERFACE DESIGN / INTERACTIVE WORK</p><h2 id="games-ui-title">Game UI<br /><em>Lab.</em></h2>
            <p>Four playable interface studies exploring how different genres communicate information, feedback and player decisions.</p>
            <ProjectLink href={`${PLAYGROUND}/games/ui`}>Explore the interface lab</ProjectLink>
          </div>
          <div className="games-ui-specimens" aria-label="Four interface specimens">
            <div className="games-ui-specimen games-ui-rpg"><span>01 / PIXEL RPG</span><strong>SLIME ROAD</strong><div className="games-hp"><i /><i /><i /><i /><i /><i /><i /><i /><b /><b /></div></div>
            <div className="games-ui-specimen games-ui-survival"><span>02 / SURVIVAL</span><strong>ABƆDE BACKPACK</strong><div className="games-inventory">{Array.from({ length: 9 }, (_, i) => <i key={i}>{i === 1 ? '✚' : i === 4 ? '◈' : ''}</i>)}</div></div>
            <div className="games-ui-specimen games-ui-tactical"><span>03 / TACTICAL</span><strong>WARDLINE</strong><div className="games-tactical-bars"><i /><i /><i /></div></div>
            <div className="games-ui-specimen games-ui-racing"><span>04 / RACING</span><strong>APEX DASH</strong><div className="games-racing-gauge"><i /></div></div>
          </div>
        </section>

        <footer className="games-footer"><span>DNA-STUDIOS / GAMES</span><span>IDEAS, WORLDS & INTERFACES IN PROGRESS.</span><span>ACCRA, GHANA</span></footer>
      </div>
    </section>
  )
}
