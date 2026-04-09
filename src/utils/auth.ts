export function isAuthenticated(): boolean {
  return localStorage.getItem('auth') === 'true'
}

export function login() {
  localStorage.setItem('auth', 'true')
}

export function logout() {
  localStorage.removeItem('auth')
}
