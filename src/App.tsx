import { NavProvider } from './components/Nav'
import { CabinetLayout } from './layouts/CabinetLayout'
import { About, Contact, Hello, Play, Resume, Work } from './pages'
import type { SectionContent } from './lib/sections'

const content: SectionContent = {
  hello: <Hello />,
  work: <Work />,
  play: <Play />,
  about: <About />,
  resume: <Resume />,
  contact: <Contact />,
}

function App() {
  return (
    <NavProvider>
      <CabinetLayout content={content} />
    </NavProvider>
  )
}

export default App
