import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import content from './data/content.json'


export default function App() {

  return (
    <main className="w-full overflow-hidden">
      <Header />
      <Hero heroTitle={content.heroTitle} heroIntro={content.heroIntro} heroBtn={content.heroBtn} />
    </main>
  )
}

