import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ApplicationProvider } from './context/ApplicationContext'
import { DarkModeProvider } from './context/DarkModeContext'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Jobs from './pages/Jobs'
import ApplicationDetail from './pages/ApplicationDetail'
import ApplicationForm from './pages/ApplicationForm'
import Analytics from './pages/Analytics'
import './styles/App.css'

function App() {
  return (
    <DarkModeProvider>
      <ApplicationProvider>
        <Router>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/applications/new" element={<ApplicationForm />} />
              <Route path="/applications/:id/edit" element={<ApplicationForm />} />
              <Route path="/applications/:id" element={<ApplicationDetail />} />
              <Route path="/analytics" element={<Analytics />} />
            </Routes>
          </MainLayout>
        </Router>
      </ApplicationProvider>
    </DarkModeProvider>
  )
}

export default App
