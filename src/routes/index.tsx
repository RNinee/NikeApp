import { createFileRoute } from '@tanstack/react-router'
import {
  Hero,
  Services,
  SpecialOffer,
  SuperQuality,
  CustomerReviews,
  Footer,
  PopularProducts,
  Subscribe,
} from '../sections'

import Nav from '../components/Nav'

const App = () => {
  return (
    <main className="relative">
      <Nav />
      <section className="padding-b xl:padding-l ">
        <Hero />
      </section>
      <section className="padding">
        <PopularProducts />
      </section>
      <section className="padding">
        <SuperQuality />
      </section>
      <section className="padding-x py-10">
        <Services />
      </section>
      <section className="padding">
        <SpecialOffer />
      </section>
      <section className="bg-pale-blue padding">
        <CustomerReviews />
      </section>
      <section className="padding-x sm:py-32 py-16 w-full">
        <Subscribe />
      </section>
      <section className="bg-black pb-8 padding-x padding-t">
        <Footer />
      </section>
    </main>
  )
}

export const Route = createFileRoute('/')({ component: App })

export default App
