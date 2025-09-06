import axios from 'axios'
import type { RegisterType } from '../components/types/RegisterType.ts'

const api = axios.create({
  baseURL: 'http://localhost:3000/auth',
  headers: {
    'Content-Type': 'application/json',
  },
})
export default {
  login: (email: string, password: string) =>
    api.post('/login', { email, password }, { withCredentials: true }),

  meAuth: () => api.get('/me/auth', { withCredentials: true }),

  register: (registerType: RegisterType) =>
    api.post('/register', registerType, {
      withCredentials: true,
    }),
  refreshToken: () => api.get('/refresh', { withCredentials: true }),
}
