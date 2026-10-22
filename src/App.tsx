import { NavProvider } from './components/Nav'
import { CabinetLayout } from './layouts/CabinetLayout'
import { About, Contact, Games, Hello, Resume, Work } from './pages'
import type { SectionContent } from './lib/sections'

const content: SectionContent = {
  hello: <Hello />,
  work: <Work />,
  games: <Games />,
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
