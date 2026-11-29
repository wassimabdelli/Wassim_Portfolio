import { Navigate, Route, Routes } from 'react-router-dom'
import HeroSection from './components/HeroSection'
import MyNavBar from './components/MyNavBar'
import TechMarquee from './components/TechMarquee'
import MySkills from './components/MySkills'
import MyExperience from './components/Experience/MyExperience'
import MyProjects from './components/Projects/MyProjects'
import MyContact from './components/Contact/MyContact'

function App() {
  return (
    <div className="min-h-screen">
      <MyNavBar />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroSection />
                <TechMarquee />
              </>
            }
          />
          <Route path="/skills" element={<MySkills />} />
          <Route path="/experience" element={<MyExperience />} />
          <Route path="/projects" element={<MyProjects />} />
          <Route path="/contact" element={<MyContact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
