import { Hero } from './components/Hero'
import { Offers } from './components/Offers'
import { FAQ } from './components/FAQ'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="overflow-x-hidden bg-ink text-snow">
      <Hero />
      <main>
        <Offers />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
