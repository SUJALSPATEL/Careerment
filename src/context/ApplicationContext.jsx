import { createContext, useContext, useEffect, useState } from 'react'
import { generateMockJobs } from '../services/mockJobs'

const ApplicationContext = createContext()

export const useApplicationContext = () => {
  const context = useContext(ApplicationContext)
  if (!context) {
    throw new Error('useApplicationContext must be used within ApplicationProvider')
  }
  return context
}

export const ApplicationProvider = ({ children }) => {
  const [jobs, setJobs] = useState([])
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)

  // Initialize jobs and applications from localStorage
  useEffect(() => {
    const savedApplications = localStorage.getItem('careerment_applications')
    const savedJobs = localStorage.getItem('careerment_jobs')

    setJobs(savedJobs ? JSON.parse(savedJobs) : generateMockJobs())

    const today = new Date()
    const fmt = (d) => d.toISOString().split('T')[0]
    const daysAgo = (n) => {
      const d = new Date()
      d.setDate(d.getDate() - n)
      return d.toISOString()
    }

    const seedData = [
      {
        id: 'app-seed-1',
        company: 'Google',
        role: 'Senior Software Engineer',
        location: 'Mountain View, CA',
        applicantName: 'Sujal Patel',
        phone: '9876543210',
        resume: 'resume.pdf',
        status: 'Offer',
        appliedAt: daysAgo(14),
        rescheduleCount: 0,
        rescheduleRequests: [],
        createdAt: daysAgo(14),
      },
      {
        id: 'app-seed-2',
        company: 'Apple',
        role: 'iOS Developer',
        location: 'Cupertino, CA',
        applicantName: 'Sujal Patel',
        phone: '9876543210',
        resume: 'resume.pdf',
        status: 'Offer',
        appliedAt: daysAgo(10),
        rescheduleCount: 0,
        rescheduleRequests: [],
        createdAt: daysAgo(10),
      },
      {
        id: 'app-seed-3',
        company: 'Meta',
        role: 'React Engineer',
        location: 'Menlo Park, CA',
        applicantName: 'Sujal Patel',
        phone: '9876543210',
        resume: 'resume.pdf',
        status: 'Rejected',
        appliedAt: daysAgo(7),
        rescheduleCount: 0,
        rescheduleRequests: [],
        createdAt: daysAgo(7),
      },
    ]

    if (savedApplications) {
      const existing = JSON.parse(savedApplications)
      const existingIds = new Set(existing.map((a) => a.id))
      // Merge seed records that are not already present
      const merged = [
        ...existing,
        ...seedData.filter((s) => !existingIds.has(s.id)),
      ]
      setApplications(merged)
    } else {
      setApplications(seedData)
    }
    setLoading(false)
  }, [])

  // Auto-save applications to localStorage whenever they change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('careerment_applications', JSON.stringify(applications))
    }
  }, [applications, loading])

  // Auto-transition: In Review -> Interview Scheduled (random 10-15 seconds per app)
  useEffect(() => {
    const interval = setInterval(() => {
      setApplications((prevApps) =>
        prevApps.map((app) => {
          if (app.status === 'In Review') {
            const deadline = app.reviewDeadline
              ? app.reviewDeadline
              : Date.now() + (Math.floor(Math.random() * 6) + 10) * 1000

            if (!app.reviewDeadline) {
              return { ...app, reviewDeadline: deadline }
            }

            if (Date.now() >= deadline) {
              const interviewDate = new Date()
              const daysAhead = Math.floor(Math.random() * 7) + 1
              interviewDate.setDate(interviewDate.getDate() + daysAhead)
              return {
                ...app,
                status: 'Interview Scheduled',
                interviewDate: interviewDate.toISOString().split('T')[0],
                reviewDeadline: undefined,
              }
            }
          }
          return app
        })
      )
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  // Apply to a job
  const applyToJob = (jobId, applicationData) => {
    const newApplication = {
      id: `app-${Date.now()}`,
      jobId,
      ...applicationData,
      status: 'In Review',
      appliedAt: new Date().toISOString(),
      rescheduleCount: 0,
      rescheduleRequests: [],
      createdAt: new Date().toISOString(),
    }
    setApplications((prev) => [...prev, newApplication])
    return newApplication
  }

  // Update application status
  const updateApplicationStatus = (applicationId, status) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId ? { ...app, status } : app
      )
    )
  }

  // Request interview reschedule (one-time only per application)
  const requestReschedule = (applicationId, newDate) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id === applicationId && (app.rescheduleCount ?? 0) === 0) {
          return {
            ...app,
            rescheduleCount: 1,
            interviewDate: newDate,
            rescheduleRequests: [
              ...(app.rescheduleRequests || []),
              {
                requestedAt: new Date().toISOString(),
                newDate,
              },
            ],
          }
        }
        return app
      })
    )
  }

  // Clear all application data from state and localStorage
  const clearAllData = () => {
    localStorage.removeItem('careerment_applications')
    setApplications([])
  }

  const getJobApplications = (jobId) => applications.filter((app) => app.jobId === jobId)
  const getUserJobApplication = (jobId) => applications.find((app) => app.jobId === jobId)
  const getAllApplications = () => applications
  const getJobById = (jobId) => jobs.find((job) => job.id === jobId)
  const getAllJobs = () => jobs

  // Add a new application
  const addApplication = (applicationData) => {
    const newApplication = {
      id: `app-${Date.now()}`,
      rescheduleCount: 0,
      rescheduleRequests: [],
      ...applicationData,
      createdAt: new Date().toISOString(),
    }
    setApplications((prev) => [...prev, newApplication])
    return newApplication
  }

  // Update an existing application
  const updateApplication = (applicationId, applicationData) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === applicationId ? { ...app, ...applicationData } : app
      )
    )
  }

  const getApplicationById = (applicationId) =>
    applications.find((app) => app.id === applicationId)

  const deleteApplication = (applicationId) => {
    setApplications((prev) => prev.filter((app) => app.id !== applicationId))
  }

  // Calculate metrics
  const calculateMetrics = () => {
    const total = applications.length
    const inReview = applications.filter((a) => a.status === 'In Review').length
    const interviews = applications.filter((a) => a.status === 'Interview Scheduled').length
    const offers = applications.filter((a) => a.status === 'Offer').length
    const rejections = applications.filter((a) => a.status === 'Rejected').length
    const responseRate =
      total > 0 ? Math.round(((interviews + offers + rejections) / total) * 100) : 0

    return { total, inReview, interviews, offers, rejections, responseRate }
  }

  const value = {
    jobs,
    applications,
    loading,
    applyToJob,
    addApplication,
    updateApplication,
    getApplicationById,
    updateApplicationStatus,
    requestReschedule,
    getJobApplications,
    getUserJobApplication,
    getAllApplications,
    getJobById,
    getAllJobs,
    deleteApplication,
    calculateMetrics,
    clearAllData,
  }

  return (
    <ApplicationContext.Provider value={value}>
      {children}
    </ApplicationContext.Provider>
  )
}
