import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Story from './components/Story'
import SignatureDishes from './components/SignatureDishes'
import MenuTeaser from './components/MenuTeaser'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Reservation from './components/Reservation'
import Footer from './components/Footer'
import FloatingCTA from './components/FloatingCTA'

function App() {
  return (
    <div className="min-h-screen bg-ocean">
      <Navbar />
      <Hero />
      <Story />
      <SignatureDishes />
      <MenuTeaser />
      <Gallery />
      <Reviews />
      <Reservation />
      <Footer />
      <FloatingCTA />
    </div>
  )
}

export default App
