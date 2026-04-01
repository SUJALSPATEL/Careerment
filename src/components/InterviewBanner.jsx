import { useState, useEffect } from 'react'
import { useApplicationContext } from '../context/ApplicationContext'
import styles from './InterviewBanner.module.css'

/**
 * Shows a floating notification banner for the next upcoming interview.
 * Auto-dismisses after 30 seconds. One banner shown at a time.
 */
const InterviewBanner = () => {
  const { applications } = useApplicationContext()
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [interviewApp, setInterviewApp] = useState(null)

  useEffect(() => {
    // Find applications with status "Interview Scheduled" and a future/today interview date
    const scheduled = applications.filter(
      (app) => app.status === 'Interview Scheduled' && app.interviewDate
    )

    if (scheduled.length === 0 || dismissed) return

    // Pick the soonest interview
    const next = scheduled.sort((a, b) =>
      new Date(a.interviewDate) - new Date(b.interviewDate)
    )[0]

    setInterviewApp(next)
    setVisible(true)

    // Auto-dismiss after 30 seconds
    const timer = setTimeout(() => {
      setVisible(false)
    }, 30000)

    return () => clearTimeout(timer)
  }, [applications, dismissed])

  if (!visible || !interviewApp) return null

  const dateLabel = new Date(interviewApp.interviewDate + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className={`${styles.banner} ${visible ? styles.show : styles.hide}`}>
      <div className={styles.bannerIcon}>🎤</div>
      <div className={styles.bannerText}>
        <strong>Interview Reminder</strong>
        <span>
          Your interview for <strong>{interviewApp.role}</strong> at{' '}
          <strong>{interviewApp.company}</strong> is scheduled on{' '}
          <strong>{dateLabel}</strong>. Good luck!
        </span>
      </div>
      <button
        className={styles.closeBtn}
        onClick={() => {
          setVisible(false)
          setDismissed(true)
        }}
        aria-label="Dismiss"
      >
        ✕
      </button>
      <div className={styles.progressBar} />
    </div>
  )
}

export default InterviewBanner
