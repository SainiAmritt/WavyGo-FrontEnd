// ============================================================
// WavyGo — Auth Token Utilities
// ============================================================
// Ready for JWT integration. Backend dev just returns a real
// JWT from login endpoint and everything works automatically.

const TOKEN_KEY = 'wavygo_token'

export const saveToken = (token) => localStorage.setItem(TOKEN_KEY, token)
export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const removeToken = () => localStorage.removeItem(TOKEN_KEY)
export const isLoggedIn = () => !!getToken()
