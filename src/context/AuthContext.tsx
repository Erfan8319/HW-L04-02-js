import { createContext, ReactNode, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { User, UserRole } from '../types'
import { makeId } from '../utils/id'

interface AuthContextValue {
  users: User[]
  currentUser: User | null
  register: (name: string, email: string, password: string, role: UserRole) => { ok: boolean; error?: string }
  login: (email: string, password: string) => { ok: boolean; error?: string }
  logout: () => void
  updateUser: (id: string, patch: Partial<Pick<User, 'name' | 'role'>>) => void
  removeUser: (id: string) => void
  addMember: (name: string, role: UserRole) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useLocalStorage<User[]>('ttm.users', [])
  const [currentUserId, setCurrentUserId] = useLocalStorage<string | null>('ttm.currentUserId', null)

  const currentUser = users.find((u) => u.id === currentUserId) ?? null

  function register(name: string, email: string, password: string, role: UserRole) {
    const normalizedEmail = email.trim().toLowerCase()
    if (!name.trim() || !normalizedEmail || !password) {
      return { ok: false, error: 'همه فیلدها الزامی هستند.' }
    }
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: 'کاربری با این ایمیل قبلا ثبت‌نام کرده است.' }
    }
    const newUser: User = {
      id: makeId(),
      name: name.trim(),
      email: normalizedEmail,
      password,
      role,
      createdAt: new Date().toISOString(),
    }
    setUsers((prev) => [...prev, newUser])
    setCurrentUserId(newUser.id)
    return { ok: true }
  }

  function login(email: string, password: string) {
    const normalizedEmail = email.trim().toLowerCase()
    const found = users.find((u) => u.email.toLowerCase() === normalizedEmail)
    if (!found || found.password !== password) {
      return { ok: false, error: 'ایمیل یا رمز عبور اشتباه است.' }
    }
    setCurrentUserId(found.id)
    return { ok: true }
  }

  function logout() {
    setCurrentUserId(null)
  }

  function updateUser(id: string, patch: Partial<Pick<User, 'name' | 'role'>>) {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...patch } : u)))
  }

  function removeUser(id: string) {
    setUsers((prev) => prev.filter((u) => u.id !== id))
  }

  function addMember(name: string, role: UserRole) {
    if (!name.trim()) return
    const newUser: User = {
      id: makeId(),
      name: name.trim(),
      email: `${makeId()}@placeholder.local`,
      password: '',
      role,
      createdAt: new Date().toISOString(),
    }
    setUsers((prev) => [...prev, newUser])
  }

  return (
    <AuthContext.Provider
      value={{ users, currentUser, register, login, logout, updateUser, removeUser, addMember }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
