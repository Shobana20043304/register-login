import axios from "axios"
import { getUserData } from "./storage"

axios.defaults.baseURL = "https://identitytoolkit.googleapis.com/v1"

const API_KEY = "AIzaSyB90npFy7d3iG8HPhwYbegt5tVU5u-GbSY"
const REGISTER_URL = `/accounts:signUp?key=${API_KEY}`
const LOGIN_URL = `/accounts:signInWithPassword?key=${API_KEY}`
const USER_DETAILS_URL = `/accounts:lookup?key=${API_KEY}`

export const RegisterApi = (inputs: any) => {
  const data = {
    displayName: inputs.name,
    email: inputs.email,
    password: inputs.password,
  }
  return axios.post(REGISTER_URL, data)
}

export const LoginApi = (inputs: any) => {
  const data = {
    email: inputs.email,
    password: inputs.password,
  }
  return axios.post(LOGIN_URL, data)
}

export const UserDetailsApi = () => {
  const data = { idToken: getUserData()?.token }
  return axios.post(USER_DETAILS_URL, data)
}
