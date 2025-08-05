import { getUserData as getStoredUserData, removeUserData } from "./storage"

export const isAuthenticated = (): boolean => {
  const userData = getStoredUserData()
  return userData?.token != null
}

export const getUserRole = (): string | null => {
  const userData = getStoredUserData()
  return userData?.role || null
}

export const getUserData = () => {
  return getStoredUserData()
}

export const logout = (): void => {
  removeUserData()
}
