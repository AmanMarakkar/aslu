import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Services } from '../components/Services'
import { Projects } from '../components/Projects'
import { Works } from '../components/Works'
import { Process } from '../components/Process'
import { About } from '../components/About'
import { Contact } from '../components/Contact'

export function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Works />
        <Process />
        <About />
        <Contact />
      </main>
    </>
  )
}
