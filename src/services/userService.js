// ============================================================
// WavyGo — User Service
// ============================================================

import apiClient from './apiClient'
import { USE_MOCK_DATA } from '../config/env'
import { user } from '../data/mockData'

export const getUserProfile = async () => {
  if (!USE_MOCK_DATA) {
    return (await apiClient.get('/user/profile')).data
  }
  return user
}

export const getUserBookings = async () => {
  if (!USE_MOCK_DATA) {
    return (await apiClient.get('/user/bookings')).data
  }
  return []
}

export const getUserStats = async () => {
  if (!USE_MOCK_DATA) {
    return (await apiClient.get('/user/stats')).data
  }
  return {
    totalRides: user.totalRides,
    kmDriven: user.kmDriven,
    co2Saved: user.co2Saved,
    ecoPoints: user.ecoPoints,
  }
}

