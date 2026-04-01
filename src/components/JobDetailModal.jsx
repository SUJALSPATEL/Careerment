import { useState } from 'react'
import { useApplicationContext } from '../context/ApplicationContext'
import { FiX } from 'react-icons/fi'
import styles from './JobDetailModal.module.css'

const JobDetailModal = ({ job, onClose }) => {
  const { applyToJob, getUserJobApplication } = useApplicationContext()
  const [formData, setFormData] = useState({
    dob: '',
    resume: null,
    photo: null,
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const existingApplication = getUserJobApplication(job.id)

  const handleFileChange = (e) => {
    const { name, files } = e.target
    if (files && files.length > 0) {
      const file = files[0]
      
      // Validate file type
      if (name === 'resume' && file.type !== 'application/pdf') {
        setErrors({ ...errors, resume: 'Resumé must be a PDF file' })
        return
      }
      if (name === 'photo' && !['image/png', 'image/jpeg'].includes(file.type)) {
        setErrors({ ...errors, photo: 'Photo must be PNG or JPG' })
        return
      }

      setFormData({ ...formData, [name]: file })
      setErrors({ ...errors, [name]: null })
    }
  }

  const handleDobChange = (e) => {
    setFormData({ ...formData, dob: e.target.value })
    if (e.target.value) {
      setErrors({ ...errors, dob: null })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = {}

    if (!formData.dob) newErrors.dob = 'Date of birth is required'
    if (!formData.resume) newErrors.resume = 'Resumé (PDF) is required'
    if (!formData.photo) newErrors.photo = 'Photo (PNG/JPG) is required'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)

    try {
      // In a real app, you'd upload files to a server
      // For now, we'll store file names as a mock
      const application = applyToJob(job.id, {
        dob: formData.dob,
        resumeFileName: formData.resume.name,
        photoFileName: formData.photo.name,
      })

      // Close modal after successful submission
      setTimeout(() => {
        onClose()
      }, 500)
    } catch (error) {
      console.error('Error submitting application:', error)
      setErrors({ submit: 'Failed to submit application' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>
          <FiX />
        </button>

        <div className={styles.jobHeader}>
          <h2>{job.company} - {job.role}</h2>
          <p className={styles.location}>{job.location}</p>
          <p className={styles.salary}>${(job.salary / 1000).toFixed(0)}k/year</p>
        </div>

        <div className={styles.jobDetails}>
          <h3>About This Role</h3>
          <p>{job.description}</p>

          <h3>Requirements</h3>
          <ul>
            {job.requirements.map((req, idx) => (
              <li key={idx}>{req}</li>
            ))}
          </ul>
        </div>

        {existingApplication ? (
          <div className={styles.alreadyApplied}>
            <p>You have already applied for this position.</p>
            <p>Application Status: <strong>{existingApplication.status}</strong></p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.applyForm}>
            <h3>Application Form</h3>

            <div className={styles.formGroup}>
              <label htmlFor="dob">Date of Birth *</label>
              <input
                id="dob"
                type="date"
                value={formData.dob}
                onChange={handleDobChange}
                className={errors.dob ? styles.inputError : ''}
              />
              {errors.dob && <span className={styles.error}>{errors.dob}</span>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="resume">Upload Resumé (PDF) *</label>
              <input
                id="resume"
                type="file"
                name="resume"
                accept=".pdf"
                onChange={handleFileChange}
                className={errors.resume ? styles.inputError : ''}
              />
              {errors.resume && <span className={styles.error}>{errors.resume}</span>}
              {formData.resume && (
                <p className={styles.fileName}>✓ {formData.resume.name}</p>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="photo">Upload Photo (PNG/JPG) *</label>
              <input
                id="photo"
                type="file"
                name="photo"
                accept=".png,.jpg,.jpeg"
                onChange={handleFileChange}
                className={errors.photo ? styles.inputError : ''}
              />
              {errors.photo && <span className={styles.error}>{errors.photo}</span>}
              {formData.photo && (
                <p className={styles.fileName}>✓ {formData.photo.name}</p>
              )}
            </div>

            {errors.submit && <p className={styles.submitError}>{errors.submit}</p>}

            <div className={styles.formActions}>
              <button
                type="submit"
                className={styles.submitBtn}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </button>
              <button
                type="button"
                className={styles.cancelBtn}
                onClick={onClose}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default JobDetailModal
