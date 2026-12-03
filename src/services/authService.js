import { mockParticipant } from '../data/mockData'

export const authService = {
  async login() { return { demo: true, user: mockParticipant } },
  async register() { return { demo: true, message: 'Demo account created locally.' } },
  async requestPasswordReset() { return { demo: true, message: 'Demo reset confirmation shown.' } },
}
