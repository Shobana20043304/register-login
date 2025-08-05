"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, GraduationCap, ArrowLeft, Mail, Lock } from "lucide-react"
import { LoginApi } from "@/lib/api"
import { storeUserData } from "@/lib/storage"
import { isAuthenticated } from "@/lib/auth"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function LoginPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const initialErrors = {
    email: { required: false },
    password: { required: false },
    custom_error: null,
  }

  const [errors, setErrors] = useState(initialErrors)
  const [inputs, setInputs] = useState({
    email: "",
    password: "",
  })

  useEffect(() => {
    if (isAuthenticated()) {
      router.push("/dashboard")
    }
  }, [router])

  const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputs({ ...inputs, [event.target.name]: event.target.value })
  }

  const validateForm = () => {
    const newErrors = { ...initialErrors }
    let hasError = false

    if (!inputs.email.trim()) {
      newErrors.email.required = true
      hasError = true
    }
    if (!inputs.password.trim()) {
      newErrors.password.required = true
      hasError = true
    }

    setErrors(newErrors)
    return !hasError
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!validateForm()) return

    setLoading(true)
    try {
      const response = await LoginApi(inputs)

      // For demo purposes, we'll determine role based on email domain or set a default
      // In a real app, this would come from the API response
      let role = "parent" // default role
      if (inputs.email.includes("admin")) role = "admin"
      else if (inputs.email.includes("student")) role = "child"

      storeUserData(response.data.idToken, role, response.data.displayName || "User")

      toast({
        title: "Login Successful!",
        description: "Welcome back to EduConnect!",
      })

      // Redirect based on role
      setTimeout(() => {
        if (role === "parent") router.push("/parent-dashboard")
        else if (role === "child") router.push("/child-dashboard")
        else if (role === "admin") router.push("/admin-dashboard")
      }, 1000)
    } catch (err: any) {
      const errorMessage = "Invalid credentials. Please check your email and password."

      setErrors({ ...errors, custom_error: errorMessage })
      toast({
        title: "Login Failed",
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" onClick={() => router.push("/")} className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Button>
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-800">Kidura</h1>
          </div>
        </div>

        <div className="max-w-md mx-auto">
          <Card className="shadow-2xl border-0">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</CardTitle>
              <CardDescription className="text-lg text-gray-600">Sign in to your Kidura</CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-base font-medium">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      value={inputs.email}
                      onChange={handleInput}
                      className="h-12 pl-10"
                    />
                  </div>
                  {errors.email.required && <p className="text-sm text-red-600">Email is required</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-base font-medium">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="Enter your password"
                      value={inputs.password}
                      onChange={handleInput}
                      className="h-12 pl-10"
                    />
                  </div>
                  {errors.password.required && <p className="text-sm text-red-600">Password is required</p>}
                </div>

                {errors.custom_error && (
                  <Alert variant="destructive">
                    <AlertDescription>{errors.custom_error}</AlertDescription>
                  </Alert>
                )}

                <Button type="submit" className="w-full h-12 text-lg font-semibold" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Signing In...
                    </>
                  ) : (
                    "Sign In"
                  )}
                </Button>

                <div className="text-center space-y-4">
                  <Link href="/forgot-password" className="text-blue-600 hover:text-blue-800 text-sm">
                    Forgot your password?
                  </Link>

                  <div className="border-t pt-4">
                    <p className="text-gray-600">
                      Don't have an account?{" "}
                      <Link href="/register" className="text-blue-600 hover:text-blue-800 font-semibold">
                        Register here
                      </Link>
                    </p>
                  </div>
                </div>
              </form>

              {/* Demo Credentials */}
              <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">Demo Credentials:</h4>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>
                    <strong>Parent:</strong> parent@demo.com / password123
                  </p>
                  <p>
                    <strong>Student:</strong> student@demo.com / password123
                  </p>
                  <p>
                    <strong>Admin:</strong> admin@demo.com / password123
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
