import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  withCredentials: true,
})

export const register = (data) => api.post('/auth/register', data)
export const login = (data) => api.post('/auth/login', data)
export const logout = () => api.post('/auth/logout')
export const getCurrentUser = () => api.get('/auth/me')

export const getCourts = () => api.get('/courts')
export const getCourt = (id) => api.get('/courts/' + id)

export const getBookings = () => api.get('/bookings')
export const createBooking = (booking) => api.post('/bookings', booking)
export const deleteBooking = (id) => api.delete('/bookings/' + id)

export default api
