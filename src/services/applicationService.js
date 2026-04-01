// Simulated API service for applications
// This layer makes it easy to transition to a real backend API

export const applicationService = {
  // Simulate API delay
  delay: (ms = 300) => new Promise(resolve => setTimeout(resolve, ms)),

  async fetchApplications() {
    await this.delay()
    // In a real app, this would make an axios call to your backend
    return Promise.resolve({ success: true })
  },

  async createApplication(data) {
    await this.delay()
    return Promise.resolve({ success: true, data })
  },

  async updateApplication(id, data) {
    await this.delay()
    return Promise.resolve({ success: true, data: { id, ...data } })
  },

  async deleteApplication(id) {
    await this.delay()
    return Promise.resolve({ success: true, id })
  },

  getCompanyLogo(domain) {
    // Uses Clearbit API for company logos
    if (!domain) {
      return null
    }
    return `https://logo.clearbit.com/${domain}`
  },
}
