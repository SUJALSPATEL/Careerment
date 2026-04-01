import { useNavigate, useParams } from 'react-router-dom'
import { useApplicationContext } from '../context/ApplicationContext'
import { FiArrowLeft, FiEdit2, FiTrash2 } from 'react-icons/fi'
import { formatDate, formatSalary } from '../utils/helpers'
import { applicationService } from '../services/applicationService'
import styles from './ApplicationDetail.module.css'

const ApplicationDetail = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const { getApplicationById, deleteApplication } = useApplicationContext()

  const application = getApplicationById(id)

  if (!application) {
    return (
      <div className={styles.notFound}>
        <h2>Application not found</h2>
        <button onClick={() => navigate('/applications')}>Back to Applications</button>
      </div>
    )
  }

  const logoUrl = applicationService.getCompanyLogo(application.companyDomain)

  const statusColors = {
    Applied: '#3b82f6',
    Interview: '#f59e0b',
    Offer: '#10b981',
    Rejected: '#ef4444',
  }

  const handleEdit = () => {
    navigate(`/applications/${id}/edit`)
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      deleteApplication(id)
      navigate('/applications')
    }
  }


  return (
    <div className={styles.detailPage}>
      <button className={styles.backBtn} onClick={() => navigate('/applications')}>
        <FiArrowLeft /> Back
      </button>

      <div className={styles.detailCard}>
        <div className={styles.headerSection}>
          <div className={styles.companySection}>
            {logoUrl && (
              <img 
                src={logoUrl}
                alt={application.company}
                className={styles.logo}
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
            )}
            <div>
              <h1>{application.company}</h1>
              <p className={styles.role}>{application.role}</p>
            </div>
          </div>
          <div className={styles.statusBadge} style={{ backgroundColor: statusColors[application.status] }}>
            {application.status}
          </div>
        </div>

        <div className={styles.actionsBar}>

          <button className={`${styles.actionBtn} ${styles.editBtn}`} onClick={handleEdit}>
            <FiEdit2 /> Edit
          </button>
          <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={handleDelete}>
            <FiTrash2 /> Delete
          </button>
        </div>

        <div className={styles.contentGrid}>
          <div className={styles.section}>
            <h3>Basic Information</h3>
            <div className={styles.infoGroup}>
              <span className={styles.label}>Company</span>
              <span className={styles.value}>{application.company}</span>
            </div>
            <div className={styles.infoGroup}>
              <span className={styles.label}>Role</span>
              <span className={styles.value}>{application.role}</span>
            </div>
            <div className={styles.infoGroup}>
              <span className={styles.label}>Location</span>
              <span className={styles.value}>{application.location}</span>
            </div>
          </div>

          <div className={styles.section}>
            <h3>Application Details</h3>
            <div className={styles.infoGroup}>
              <span className={styles.label}>Platform</span>
              <span className={styles.value}>{application.platform}</span>
            </div>
            <div className={styles.infoGroup}>
              <span className={styles.label}>Status</span>
              <span
                className={styles.statusBadgeInline}
                style={{ backgroundColor: statusColors[application.status] }}
              >
                {application.status}
              </span>
            </div>
            {application.salary && (
              <div className={styles.infoGroup}>
                <span className={styles.label}>Salary</span>
                <span className={styles.value}>{formatSalary(application.salary)}</span>
              </div>
            )}
          </div>

          <div className={styles.section}>
            <h3>Timeline</h3>
            <div className={styles.infoGroup}>
              <span className={styles.label}>Applied Date</span>
              <span className={styles.value}>{formatDate(application.appliedDate)}</span>
            </div>
            {application.interviewDate && (
              <div className={styles.infoGroup}>
                <span className={styles.label}>Interview Date</span>
                <span className={styles.value}>{formatDate(application.interviewDate)}</span>
              </div>
            )}
          </div>

          {application.notes && (
            <div className={`${styles.section} ${styles.fullWidth}`}>
              <h3>Notes</h3>
              <div className={styles.notesBox}>{application.notes}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ApplicationDetail
