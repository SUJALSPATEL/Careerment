// Utility functions for formatting and calculations

export const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export const formatSalary = (salary) => {
  if (!salary) return 'N/A'
  return `$${salary.toLocaleString()}`
}

export const getDaysSinceApplication = (appliedDate) => {
  const today = new Date()
  const applied = new Date(appliedDate)
  const diffTime = Math.abs(today - applied)
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

export const getMonthFromDate = (dateString) => {
  if (!dateString) return null
  const date = new Date(dateString)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

export const getStatusColor = (status) => {
  const colors = {
    Applied: '#3b82f6',
    Interview: '#f59e0b',
    Offer: '#10b981',
    Rejected: '#ef4444',
  }
  return colors[status] || '#6b7280'
}

export const calculateMetrics = (applications) => {
  const total = applications.length
  const interviews = applications.filter(app => app.status === 'Interview Scheduled').length
  const offers = applications.filter(app => app.status === 'Offer').length
  const rejections = applications.filter(app => app.status === 'Rejected').length
  const responseRate = total > 0 ? Math.round(((interviews + offers + rejections) / total) * 100) : 0

  return {
    total,
    interviews,
    offers,
    rejections,
    responseRate,
  }
}

export const groupByMonth = (applications) => {
  const grouped = {}

  applications.forEach(app => {
    const month = getMonthFromDate(app.appliedAt)
    if (!month) return

    if (!grouped[month]) {
      grouped[month] = 0
    }
    grouped[month]++
  })

  return Object.entries(grouped)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([month, count]) => ({
      month,
      count,
    }))
}

export const groupByStatus = (applications) => {
  const statuses = ['In Review', 'Interview Scheduled', 'Offer', 'Rejected']
  return statuses.map(status => ({
    name: status,
    value: applications.filter(app => app.status === status).length,
  }))
}
