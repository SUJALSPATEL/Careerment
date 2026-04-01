import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiMenu, FiX, FiMoon, FiSun } from 'react-icons/fi'
import { useDarkMode } from '../context/DarkModeContext'
import InterviewBanner from '../components/InterviewBanner'
import styles from './MainLayout.module.css'

const MainLayout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { isDarkMode, toggleDarkMode } = useDarkMode()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <div className={styles.layout}>
      <InterviewBanner />

      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <Link to="/" className={styles.logo}>
            Careerment
          </Link>

          <button className={styles.menuToggle} onClick={toggleMenu}>
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>

          <ul className={`${styles.navLinks} ${isMenuOpen ? styles.active : ''}`}>
            <li>
              <Link to="/" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/jobs" onClick={() => setIsMenuOpen(false)}>
                Jobs
              </Link>
            </li>
            <li>
              <Link to="/analytics" onClick={() => setIsMenuOpen(false)}>
                Analytics
              </Link>
            </li>
            <li>
              <button className={styles.darkModeToggle} onClick={toggleDarkMode}>
                {isDarkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <main className={styles.mainContent}>
        <div className={styles.container}>{children}</div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <p>&copy; 2024 Careerment. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout
