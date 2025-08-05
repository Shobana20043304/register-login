interface UserData {
  token: string
  role: string
  name: string
}

export const storeUserData = (token: string, role: string, name: string): void => {
  const userData: UserData = { token, role, name }
  localStorage.setItem("userData", JSON.stringify(userData))
}

export const getUserData = (): UserData | null => {
  const data = localStorage.getItem("userData")
  return data ? JSON.parse(data) : null
}

export const removeUserData = (): void => {
  localStorage.removeItem("userData")
}
