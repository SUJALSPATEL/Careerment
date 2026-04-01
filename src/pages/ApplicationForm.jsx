import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { useApplicationContext } from '../context/ApplicationContext'
import { applicationValidationSchema } from '../utils/validationSchema'
import styles from './ApplicationForm.module.css'

const ApplicationForm = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { id } = useParams()
  const { addApplication, updateApplication, getApplicationById } = useApplicationContext()
  const [resumeFile, setResumeFile] = useState(null)
  const [resumeError, setResumeError] = useState('')
  
  // Get job data from location state if coming from Jobs page
  const jobData = location.state?.job
  
  // Ensure we have job data for new applications
  if (!jobData && !id) {
    return (
      <div className={styles.container}>
        <div className={styles.errorMessage}>
          <p>Please select a job to apply for.</p>
          <button onClick={() => navigate('/jobs')} className={styles.backBtn}>
            Back to Jobs
          </button>
        </div>
      </div>
    )
  }
  
  const application = id ? getApplicationById(id) : null
  const isEditing = !!application

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(applicationValidationSchema),
    defaultValues: application || {
      applicantName: '',
      phone: '',
      notes: '',
      resume: null,
    },
  })

  const handleResumeChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    if (!allowedTypes.includes(file.type)) {
      setResumeError('Only PDF, DOC, DOCX files are allowed')
      setResumeFile(null)
      return
    }

    // Validate file size (5MB)
    if (file.size > 5242880) {
      setResumeError('Resume size must be less than 5MB')
      setResumeFile(null)
      return
    }

    setResumeError('')
    setResumeFile(file)
  }

  const onSubmit = async (data) => {
    if (!resumeFile && !isEditing) {
      setResumeError('Resume is required')
      return
    }

    try {
      const formData = {
        ...data,
        company: jobData.company,
        role: jobData.role,
        location: jobData.location,
        resume: resumeFile ? resumeFile.name : null,
        status: 'In Review',
        appliedAt: new Date().toISOString(),
      }
      
      if (isEditing) {
        updateApplication(id, formData)
      } else {
        addApplication(formData)
      }
      navigate('/jobs')
    } catch (error) {
      console.error('Error saving application:', error)
    }
  }

  const handleCancel = () => {
    navigate('/jobs')
  }

  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        <h1>{isEditing ? 'Edit Application' : 'Apply to Job'}</h1>
        
        {/* Job Summary */}
        <div className={styles.jobSummary}>
          <div className={styles.jobSummaryItem}>
            <span className={styles.label}>Company:</span>
            <span className={styles.value}>{jobData?.company}</span>
          </div>
          <div className={styles.jobSummaryItem}>
            <span className={styles.label}>Role:</span>
            <span className={styles.value}>{jobData?.role}</span>
          </div>
          <div className={styles.jobSummaryItem}>
            <span className={styles.label}>Location:</span>
            <span className={styles.value}>{jobData?.location}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Applicant Name *</label>
              <input
                type="text"
                {...register('applicantName')}
                className={errors.applicantName ? styles.inputError : ''}
                placeholder="Your full name"
              />
              {errors.applicantName && <span className={styles.error}>{errors.applicantName.message}</span>}
            </div>

            <div className={styles.formGroup}>
              <label>Phone Number *</label>
              <input
                type="tel"
                {...register('phone')}
                className={errors.phone ? styles.inputError : ''}
                placeholder="10-digit phone number"
                maxLength={10}
              />
              {errors.phone && <span className={styles.error}>{errors.phone.message}</span>}
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Notes (Optional)</label>
            <textarea
              {...register('notes')}
              className={errors.notes ? styles.inputError : ''}
              placeholder="Any additional notes about this application..."
              rows="4"
            />
            {errors.notes && <span className={styles.error}>{errors.notes.message}</span>}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="resume">Upload Resume *</label>
            <p className={styles.requiredNote}>Resume is required</p>
            <div className={styles.fileInputWrapper}>
              <input
                id="resume"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleResumeChange}
                className={styles.fileInput}
              />
              <label htmlFor="resume" className={styles.fileInputLabel}>
                {resumeFile ? `✓ ${resumeFile.name}` : '📄 Click to upload resume (PDF, DOC, DOCX)'}
              </label>
              {resumeFile && (
                <button
                  type="button"
                  onClick={() => {
                    setResumeFile(null)
                    document.getElementById('resume').value = ''
                  }}
                  className={styles.removeFileBtn}
                >
                  ✕ Remove
                </button>
              )}
            </div>
            {resumeError && <span className={styles.error}>{resumeError}</span>}
            <p className={styles.fileHint}>Max size: 5MB • Supported: PDF, DOC, DOCX</p>
          </div>

          <div className={styles.formActions}>
            <button type="submit" className={styles.submitBtn}>
              {isEditing ? 'Update Application' : 'Submit Application'}
            </button>
            <button type="button" onClick={handleCancel} className={styles.cancelBtn}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ApplicationForm
