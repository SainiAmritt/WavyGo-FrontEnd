// ============================================================
// WavyGo — Auth Service
// ============================================================

import apiClient from './apiClient'
import { USE_MOCK_DATA } from '../config/env'
import { saveToken, removeToken } from '../utils/auth'

export const loginUser = async (email, password) => {
  if (!USE_MOCK_DATA) {
    const { data } = await apiClient.post('/auth/login', { email, password })
    if (data.token) {
      saveToken(data.token)
    }
    return data
  }

  // Simulate 600ms network delay
  await new Promise((resolve) => setTimeout(resolve, 600))
  
  const mockResponse = {
    success: true,
    token: 'mock-jwt-token-abc123',
    user: { name: 'Rohan', email },
  }
  
  saveToken(mockResponse.token)
  return mockResponse
}

export const signupUser = async (formData) => {
  if (!USE_MOCK_DATA) {
    const { data } = await apiClient.post('/auth/signup', formData)
    if (data.token) {
      saveToken(data.token)
    }
    return data
  }

  // Simulate 600ms network delay
  await new Promise((resolve) => setTimeout(resolve, 600))
  
  const mockResponse = {
    success: true,
    token: 'mock-jwt-token-xyz789',
    message: 'Account created successfully',
  }
  
  saveToken(mockResponse.token)
  return mockResponse
}

export const logoutUser = () => {
  removeToken()
}

