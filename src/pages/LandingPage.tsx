import { BrowseBusinesses } from '../components/BrowseBusinesses'
import { FeaturedBusinesses } from '../components/FeaturedBusinesses'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Nav } from '../components/Nav'
import { Pricing } from '../components/Pricing'

export function LandingPage() {
  return (
    <div className="min-h-svh bg-paper text-ink">
      <Nav />
      <main>
        <Hero />
        <BrowseBusinesses />
        <Pricing />
        <FeaturedBusinesses />
      </main>
      <Footer />
    </div>
  )
}
