import { useMemo, useState } from 'react'
import { useApplicationContext } from '../context/ApplicationContext'
import { calculateMetrics, groupByStatus, groupByMonth } from '../utils/helpers'
import { generateMockJobs } from '../services/mockJobs'
import {
  PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import styles from './Analytics.module.css'

const ALL_JOBS = generateMockJobs()

const STATUS_COLORS = {
  'In Review': '#6366f1',
  'Interview Scheduled': '#f59e0b',
  Offer: '#10b981',
  Rejected: '#ef4444',
}

// Get min/max dates for reschedule (today+1 to today+14)
const getRescheduleBounds = () => {
  const min = new Date()
  min.setDate(min.getDate() + 1)
  const max = new Date()
  max.setDate(max.getDate() + 14)
  return {
    min: min.toISOString().split('T')[0],
    max: max.toISOString().split('T')[0],
  }
}

const Analytics = () => {
  const { applications, requestReschedule, updateApplication, clearAllData } = useApplicationContext()
  const metrics = calculateMetrics(applications)

  const pieData = useMemo(() => groupByStatus(applications), [applications])
  const chartData = useMemo(() => groupByMonth(applications), [applications])
  const monthlyData = chartData.map((item) => ({ month: item.month, count: item.count }))

  // Reschedule UI state: { [appId]: selectedDate }
  const [rescheduleInputs, setRescheduleInputs] = useState({})
  const [rescheduleError, setRescheduleError] = useState({})
  const [showConfirm, setShowConfirm] = useState(false)

  const enrichedApplications = useMemo(() => {
    return applications.map((app) => {
      const job = ALL_JOBS.find((j) => j.company === app.company && j.role === app.role)
      return { ...app, jobDetails: job || null }
    })
  }, [applications])

  const handleRescheduleSubmit = (app) => {
    const newDate = rescheduleInputs[app.id]
    if (!newDate) {
      setRescheduleError((prev) => ({ ...prev, [app.id]: 'Please select a new date.' }))
      return
    }
    const bounds = getRescheduleBounds()
    if (newDate < bounds.min || newDate > bounds.max) {
      setRescheduleError((prev) => ({ ...prev, [app.id]: 'Date must be within the next 2 weeks.' }))
      return
    }
    requestReschedule(app.id, newDate)
    setRescheduleInputs((prev) => ({ ...prev, [app.id]: '' }))
    setRescheduleError((prev) => ({ ...prev, [app.id]: '' }))
  }

  return (
    <div className={styles.analyticsPage}>
      {/* Header */}
      <div className={styles.header}>
        <h1>Analytics Dashboard</h1>
        <p className={styles.headerSub}>Track your job search performance at a glance</p>
      </div>

      {/* Metrics */}
      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricIcon}>📋</div>
          <div className={styles.metricLabel}>Total Applications</div>
          <div className={styles.metricValue}>{metrics.total}</div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricIcon}>🎤</div>
          <div className={styles.metricLabel}>Interviews</div>
          <div className={styles.metricValue}>{metrics.interviews}</div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricIcon}>🏆</div>
          <div className={styles.metricLabel}>Offers</div>
          <div className={styles.metricValue}>{metrics.offers}</div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricIcon}>❌</div>
          <div className={styles.metricLabel}>Rejections</div>
          <div className={styles.metricValue}>{metrics.rejections}</div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricIcon}>📈</div>
          <div className={styles.metricLabel}>Response Rate</div>
          <div className={styles.metricValue}>{metrics.responseRate}%</div>
        </div>
      </div>

      {/* Charts */}
      <div className={styles.chartsGrid}>
        <div className={styles.chartCard}>
          <h2>Status Distribution</h2>
          <div className={styles.chartContainer}>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={90}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name] || '#8884d8'} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className={styles.noData}>No data yet — apply to some jobs!</p>
            )}
          </div>
        </div>

        <div className={styles.chartCard}>
          <h2>Monthly Applications</h2>
          <div className={styles.chartContainer}>
            {monthlyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="count"
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    dot={{ fill: '#6366f1', r: 4 }}
                    activeDot={{ r: 6 }}
                    name="Applications"
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className={styles.noData}>No data yet — apply to some jobs!</p>
            )}
          </div>
        </div>
      </div>

      {/* Status Summary */}
      <div className={styles.summaryCard}>
        <h2>Status Summary</h2>
        <div className={styles.summaryTable}>
          <div className={styles.summaryHeader}>
            <span>Status</span>
            <span>Count</span>
            <span>Percentage</span>
          </div>
          {Object.entries({
            'In Review': applications.filter((a) => a.status === 'In Review').length,
            'Interview Scheduled': applications.filter((a) => a.status === 'Interview Scheduled').length,
            Offer: applications.filter((a) => a.status === 'Offer').length,
            Rejected: applications.filter((a) => a.status === 'Rejected').length,
          }).map(([status, count]) => (
            <div key={status} className={styles.summaryRow}>
              <span>
                <span className={styles.statusDot} style={{ backgroundColor: STATUS_COLORS[status] }} />
                {status}
              </span>
              <span>{count}</span>
              <span>{metrics.total > 0 ? ((count / metrics.total) * 100).toFixed(1) : 0}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Applied Jobs Details Section */}
      <div className={styles.appliedSection}>
        <div className={styles.appliedSectionHeader}>
          <h2>Applied Jobs</h2>
          <span className={styles.appliedCount}>{applications.length} total</span>
        </div>

        {applications.length === 0 ? (
          <div className={styles.noApplications}>
            <span>📋</span>
            <p>You haven't applied to any jobs yet. Head to the Jobs tab to get started!</p>
          </div>
        ) : (
          <div className={styles.appliedJobsList}>
            {enrichedApplications.map((app, idx) => {
              const bounds = getRescheduleBounds()
              const canReschedule = app.status === 'Interview Scheduled' && (app.rescheduleCount || 0) === 0
              const rescheduled = app.status === 'Interview Scheduled' && (app.rescheduleCount || 0) > 0

              return (
                <div key={idx} className={styles.appliedJobCard}>
                  <div className={styles.appliedJobLeft}>
                    <div className={styles.appliedJobLogo}>
                      {(app.company || '?').charAt(0)}
                    </div>
                    <div className={styles.appliedJobInfo}>
                      <h3>{app.role}</h3>
                      <p className={styles.appliedJobCompany}>{app.company}</p>
                      <div className={styles.appliedJobMeta}>
                        {app.jobDetails && (
                          <>
                            <span>📍 {app.jobDetails.location}</span>
                            <span>💰 ${app.jobDetails.salary?.toLocaleString()}</span>
                          </>
                        )}
                        <span>📅 Applied: {app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : 'N/A'}</span>
                        {app.applicantName && <span>👤 {app.applicantName}</span>}
                        {app.interviewDate && (
                          <span className={styles.interviewDateBadge}>
                            🎤 Interview: {new Date(app.interviewDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                          </span>
                        )}
                      </div>

                      {app.jobDetails && (
                        <p className={styles.appliedJobDesc}>
                          {app.jobDetails.description.substring(0, 130)}...
                        </p>
                      )}
                      {app.jobDetails?.requirements && (
                        <div className={styles.appliedJobTags}>
                          {app.jobDetails.requirements.slice(0, 4).map((req, i) => (
                            <span key={i} className={styles.appliedTag}>{req}</span>
                          ))}
                        </div>
                      )}

                      {/* Reschedule area */}
                      {canReschedule && (
                        <div className={styles.rescheduleBox}>
                          <p className={styles.rescheduleTitle}>📆 Request Interview Reschedule <span className={styles.oneTimeNote}>(one-time only)</span></p>
                          <div className={styles.rescheduleRow}>
                            <input
                              type="date"
                              min={bounds.min}
                              max={bounds.max}
                              value={rescheduleInputs[app.id] || ''}
                              onChange={(e) => setRescheduleInputs((prev) => ({ ...prev, [app.id]: e.target.value }))}
                              className={styles.rescheduleInput}
                            />
                            <button
                              className={styles.rescheduleBtn}
                              onClick={() => handleRescheduleSubmit(app)}
                            >
                              Reschedule
                            </button>
                          </div>
                          {rescheduleError[app.id] && (
                            <p className={styles.rescheduleError}>{rescheduleError[app.id]}</p>
                          )}
                        </div>
                      )}
                      {rescheduled && (
                        <div className={styles.rescheduledBadge}>
                          ✅ Interview rescheduled to {new Date(app.interviewDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className={styles.appliedJobRight}>
                    <span
                      className={styles.appliedStatus}
                      style={{
                        backgroundColor: (STATUS_COLORS[app.status] || '#6366f1') + '1a',
                        color: STATUS_COLORS[app.status] || '#6366f1',
                        borderColor: STATUS_COLORS[app.status] || '#6366f1',
                      }}
                    >
                      {app.status === 'Interview Scheduled' && app.interviewDate
                        ? `Interview Scheduled on ${new Date(app.interviewDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
                        : app.status}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* ── Clear Data Button (bottom-right, fixed) ── */}
      <button
        className={styles.clearDataBtn}
        onClick={() => setShowConfirm(true)}
        title="Clear all application data"
      >
        🗑 Clear Data
      </button>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className={styles.confirmOverlay}>
          <div className={styles.confirmBox}>
            <div className={styles.confirmIcon}>⚠️</div>
            <h3>Clear All Data?</h3>
            <p>This will permanently delete all your applications from local storage. This action cannot be undone.</p>
            <div className={styles.confirmActions}>
              <button
                className={styles.confirmDeleteBtn}
                onClick={() => {
                  clearAllData()
                  setShowConfirm(false)
                }}
              >
                Yes, Clear All
              </button>
              <button
                className={styles.confirmCancelBtn}
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Analytics
