import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { generateMockJobs } from '../services/mockJobs'
import { useApplicationContext } from '../context/ApplicationContext'
import SearchBar from '../components/SearchBar'
import styles from './Jobs.module.css'

const ALL_JOBS = generateMockJobs()

const Jobs = () => {
  const navigate = useNavigate()
  const { applications } = useApplicationContext()

  const [jobs] = useState(ALL_JOBS)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedJob, setSelectedJob] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [activeTab, setActiveTab] = useState('available') // 'available' | 'applied'

  // Build applied jobs data by matching applications to job objects
  const appliedJobs = useMemo(() => {
    return applications
      .map((app) => {
        const jobMatch = jobs.find(
          (j) => j.company === app.company && j.role === app.role
        )
        return { application: app, job: jobMatch || null }
      })
      .filter((item) => item.job !== null)
  }, [applications, jobs])

  const appliedJobIds = useMemo(
    () => new Set(appliedJobs.map((item) => item.job.id)),
    [appliedJobs]
  )

  // Available jobs = total jobs minus applied
  const availableJobs = useMemo(() => {
    if (!searchTerm.trim()) return jobs.filter((j) => !appliedJobIds.has(j.id))
    const term = searchTerm.toLowerCase()
    return jobs
      .filter((j) => !appliedJobIds.has(j.id))
      .filter(
        (job) =>
          job.role.toLowerCase().includes(term) ||
          job.company.toLowerCase().includes(term) ||
          job.location.toLowerCase().includes(term) ||
          job.description.toLowerCase().includes(term)
      )
  }, [jobs, appliedJobIds, searchTerm])

  const handleJobClick = (job) => {
    setSelectedJob(job)
    setShowModal(true)
  }

  const handleApply = () => {
    if (selectedJob) {
      navigate('/applications/new', { state: { jobId: selectedJob.id, job: selectedJob } })
      setShowModal(false)
    }
  }

  const statusColor = (status) => {
    const map = {
      'In Review': '#6366f1',
      'Interview Scheduled': '#f59e0b',
      Offer: '#10b981',
      Rejected: '#ef4444',
    }
    return map[status] || '#6366f1'
  }

  return (
    <div className={styles.jobsPage}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>{activeTab === 'available' ? 'Available Jobs' : 'Applied Jobs'}</h1>
          <p className={styles.subtitle}>
            {activeTab === 'available'
              ? 'Discover opportunities that match your skills'
              : 'Jobs you have already applied to'}
          </p>
        </div>
        <div className={styles.statsContainer}>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>{jobs.length - appliedJobIds.size}</div>
            <div className={styles.statLabel}>Available</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>{appliedJobIds.size}</div>
            <div className={styles.statLabel}>Applied</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>{jobs.length}</div>
            <div className={styles.statLabel}>Total</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabsRow}>
        <button
          className={`${styles.tab} ${activeTab === 'available' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('available')}
        >
          🔍 Available Jobs
          <span className={styles.tabBadge}>{jobs.length - appliedJobIds.size}</span>
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'applied' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('applied')}
        >
          ✅ Applied Jobs
          <span className={styles.tabBadge}>{appliedJobIds.size}</span>
        </button>
      </div>

      {/* Available Jobs Tab */}
      {activeTab === 'available' && (
        <>
          <SearchBar
            placeholder="Search by role, company, or location..."
            onSearch={setSearchTerm}
          />

          <div className={styles.resultsHeader}>
            <p className={styles.resultCount}>
              Showing <strong>{availableJobs.length}</strong> of{' '}
              <strong>{jobs.length - appliedJobIds.size}</strong> available jobs
            </p>
          </div>

          {availableJobs.length === 0 ? (
            <div className={styles.emptyState}>
              <p className={styles.emptyIcon}>🔍</p>
              <h3>No jobs found</h3>
              <p>Try adjusting your search or you've applied to all matching jobs!</p>
            </div>
          ) : (
            <div className={styles.jobsGrid}>
              {availableJobs.map((job) => (
                <div
                  key={job.id}
                  className={styles.jobCardWrapper}
                  onClick={() => handleJobClick(job)}
                >
                  <div className={styles.jobCardHeader}>
                    <div className={styles.jobInfo}>
                      <h3 className={styles.jobRole}>{job.role}</h3>
                      <p className={styles.jobCompany}>{job.company}</p>
                    </div>
                    <div className={styles.companyLogo}>
                      {job.company.charAt(0)}
                    </div>
                  </div>

                  <div className={styles.jobMeta}>
                    <span className={styles.metaItem}>📍 {job.location}</span>
                    <span className={styles.metaItem}>💰 ${job.salary.toLocaleString()}</span>
                  </div>

                  <p className={styles.jobDescription}>
                    {job.description.substring(0, 110)}...
                  </p>

                  <div className={styles.requirements}>
                    {job.requirements.slice(0, 3).map((req, idx) => (
                      <span key={idx} className={styles.tag}>
                        {req}
                      </span>
                    ))}
                    {job.requirements.length > 3 && (
                      <span className={styles.tag}>+{job.requirements.length - 3}</span>
                    )}
                  </div>

                  <div className={styles.cardFooter}>
                    <span className={styles.postedDate}>
                      Posted: {new Date(job.postedDate).toLocaleDateString()}
                    </span>
                    <button
                      className={styles.applyBtn}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleJobClick(job)
                      }}
                    >
                      View & Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Applied Jobs Tab */}
      {activeTab === 'applied' && (
        <>
          {appliedJobs.length === 0 ? (
            <div className={styles.emptyState}>
              <p className={styles.emptyIcon}>📋</p>
              <h3>No applications yet</h3>
              <p>
                Switch to Available Jobs and start applying!
              </p>
              <button className={styles.applyBtn} style={{ marginTop: '1rem' }} onClick={() => setActiveTab('available')}>
                Browse Jobs
              </button>
            </div>
          ) : (
            <div className={styles.appliedJobsList}>
              {appliedJobs.map(({ job, application }, idx) => (
                <div key={idx} className={styles.appliedCard}>
                  <div className={styles.appliedCardLeft}>
                    <div className={styles.appliedLogo}>{job.company.charAt(0)}</div>
                    <div className={styles.appliedInfo}>
                      <h3 className={styles.appliedRole}>{job.role}</h3>
                      <p className={styles.appliedCompany}>{job.company}</p>
                      <div className={styles.appliedMeta}>
                        <span>📍 {job.location}</span>
                        <span>💰 ${job.salary.toLocaleString()}</span>
                        <span>📅 Applied: {application.appliedAt ? new Date(application.appliedAt).toLocaleDateString() : 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                  <div className={styles.appliedCardRight}>
                    <span
                      className={styles.statusBadge}
                      style={{ backgroundColor: statusColor(application.status) + '22', color: statusColor(application.status), borderColor: statusColor(application.status) }}
                    >
                      {application.status}
                    </span>
                    <button
                      className={styles.viewDetailsBtn}
                      onClick={() => handleJobClick(job)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Job Detail Modal */}
      {showModal && selectedJob && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={() => setShowModal(false)}>✕</button>

            <div className={styles.modalContent}>
              <div className={styles.modalHeader}>
                <div className={styles.modalLogo}>{selectedJob.company.charAt(0)}</div>
                <div>
                  <h2>{selectedJob.role}</h2>
                  <p className={styles.modalCompany}>{selectedJob.company}</p>
                </div>
              </div>

              <div className={styles.jobDetails}>
                <div className={styles.detailRow}>
                  <span className={styles.label}>📍 Location:</span>
                  <span className={styles.value}>{selectedJob.location}</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.label}>💰 Salary:</span>
                  <span className={styles.value}>${selectedJob.salary.toLocaleString()}</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.label}>📅 Posted:</span>
                  <span className={styles.value}>
                    {new Date(selectedJob.postedDate).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className={styles.section}>
                <h3>Description</h3>
                <p>{selectedJob.description}</p>
              </div>

              <div className={styles.section}>
                <h3>Requirements</h3>
                <ul className={styles.requirementsList}>
                  {selectedJob.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>

              <div className={styles.modalActions}>
                <button
                  className={`${styles.modalBtn} ${styles.secondaryBtn}`}
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
                {/* Only show Apply Now if not already applied */}
                {!appliedJobIds.has(selectedJob.id) && (
                  <button className={`${styles.modalBtn} ${styles.primaryBtn}`} onClick={handleApply}>
                    Apply Now
                  </button>
                )}
                {appliedJobIds.has(selectedJob.id) && (
                  <span className={styles.alreadyApplied}>✅ Already Applied</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Jobs
