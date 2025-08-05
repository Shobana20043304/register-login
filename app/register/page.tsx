"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, GraduationCap, Users, Shield, ArrowLeft } from "lucide-react"
import { RegisterApi } from "@/lib/api"
import { storeUserData } from "@/lib/storage"
import { isAuthenticated } from "@/lib/auth"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function RegisterPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [selectedRole, setSelectedRole] = useState(searchParams.get("role") || "parent")

  const initialErrors = {
    name: { required: false },
    email: { required: false },
    password: { required: false },
    grade: { required: false },
    parentId: { required: false },
    custom_error: null,
  }

  const [errors, setErrors] = useState(initialErrors)
  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    password: "",
    role: selectedRole,
    grade: "",
    parentId: "",
    phone: "",
  })

  useEffect(() => {
    if (isAuthenticated()) {
      router.push("/dashboard")
    }
  }, [router])

  const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputs({ ...inputs, [event.target.name]: event.target.value })
  }

  const handleRoleChange = (role: string) => {
    setSelectedRole(role)
    setInputs({ ...inputs, role })
  }

  const validateForm = () => {
    const newErrors = { ...initialErrors }
    let hasError = false

    if (!inputs.name.trim()) {
      newErrors.name.required = true
      hasError = true
    }
    if (!inputs.email.trim()) {
      newErrors.email.required = true
      hasError = true
    }
    if (!inputs.password.trim()) {
      newErrors.password.required = true
      hasError = true
    }
    if (selectedRole === "child" && !inputs.grade.trim()) {
      newErrors.grade.required = true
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
      const response = await RegisterApi({ ...inputs, role: selectedRole })
      storeUserData(response.data.idToken, selectedRole, inputs.name)

      toast({
        title: "Registration Successful!",
        description: `Welcome to Kidura, ${inputs.name}!`,
      })

      // Redirect based on role
      setTimeout(() => {
        if (selectedRole === "parent") router.push("/parent-dashboard")
        else if (selectedRole === "child") router.push("/child-dashboard")
        else if (selectedRole === "admin") router.push("/admin-dashboard")
      }, 1000)
    } catch (err: any) {
      let errorMessage = "Registration failed. Please try again."

      if (err.response?.data?.error?.message === "EMAIL_EXISTS") {
        errorMessage = "This email is already registered!"
      } else if (err.response?.data?.error?.message?.includes("WEAK_PASSWORD")) {
        errorMessage = "Password should be at least 6 characters!"
      }

      setErrors({ ...errors, custom_error: errorMessage })
      toast({
        title: "Registration Failed",
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "parent":
        return <Users className="h-5 w-5" />
      case "child":
        return <GraduationCap className="h-5 w-5" />
      case "admin":
        return <Shield className="h-5 w-5" />
      default:
        return <Users className="h-5 w-5" />
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "parent":
        return "text-blue-600 border-blue-200"
      case "child":
        return "text-green-600 border-green-200"
      case "admin":
        return "text-purple-600 border-purple-200"
      default:
        return "text-blue-600 border-blue-200"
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

        <div className="max-w-2xl mx-auto">
          <Card className="shadow-2xl border-0">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-3xl font-bold text-gray-800 mb-2">Create Your Account</CardTitle>
              <CardDescription className="text-lg text-gray-600">
                Join Kidura and start your educational journey
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Role Selection */}
              <div className="space-y-4">
                <Label className="text-base font-semibold">Select Your Role</Label>
                <Tabs value={selectedRole} onValueChange={handleRoleChange} className="w-full">
                  <TabsList className="grid w-full grid-cols-3 h-12">
                    <TabsTrigger value="parent" className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>Parent</span>
                    </TabsTrigger>
                    <TabsTrigger value="child" className="flex items-center space-x-2">
                      <GraduationCap className="h-4 w-4" />
                      <span>Student</span>
                    </TabsTrigger>
                    <TabsTrigger value="admin" className="flex items-center space-x-2">
                      <Shield className="h-4 w-4" />
                      <span>Admin</span>
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="parent" className="mt-6">
                    <div className={`p-4 rounded-lg border-2 ${getRoleColor("parent")} bg-blue-50/50`}>
                      <div className="flex items-center space-x-2 mb-2">
                        {getRoleIcon("parent")}
                        <h3 className="font-semibold">Parent Account</h3>
                      </div>
                      <p className="text-sm text-gray-600">
                        Track your child's progress, communicate with teachers, and stay updated with school activities.
                      </p>
                    </div>
                  </TabsContent>

                  <TabsContent value="child" className="mt-6">
                    <div className={`p-4 rounded-lg border-2 ${getRoleColor("child")} bg-green-50/50`}>
                      <div className="flex items-center space-x-2 mb-2">
                        {getRoleIcon("child")}
                        <h3 className="font-semibold">Student Account</h3>
                      </div>
                      <p className="text-sm text-gray-600">
                        Access your assignments, view grades, track attendance, and communicate with teachers.
                      </p>
                    </div>
                  </TabsContent>

                  <TabsContent value="admin" className="mt-6">
                    <div className={`p-4 rounded-lg border-2 ${getRoleColor("admin")} bg-purple-50/50`}>
                      <div className="flex items-center space-x-2 mb-2">
                        {getRoleIcon("admin")}
                        <h3 className="font-semibold">Administrator Account</h3>
                      </div>
                      <p className="text-sm text-gray-600">
                        Manage users, oversee school operations, and maintain system-wide communications.
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Registration Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={inputs.name}
                      onChange={handleInput}
                      className="h-12"
                    />
                    {errors.name.required && <p className="text-sm text-red-600">Name is required</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      value={inputs.email}
                      onChange={handleInput}
                      className="h-12"
                    />
                    {errors.email.required && <p className="text-sm text-red-600">Email is required</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">Password *</Label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="Create a strong password"
                      value={inputs.password}
                      onChange={handleInput}
                      className="h-12"
                    />
                    {errors.password.required && <p className="text-sm text-red-600">Password is required</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter phone number"
                      value={inputs.phone}
                      onChange={handleInput}
                      className="h-12"
                    />
                  </div>
                </div>

                {/* Role-specific fields */}
                {selectedRole === "child" && (
                  <div className="space-y-2">
                    <Label htmlFor="grade">Grade/Class *</Label>
                    <Select onValueChange={(value) => setInputs({ ...inputs, grade: value })}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select your grade" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Grade 1</SelectItem>
                        <SelectItem value="2">Grade 2</SelectItem>
                        <SelectItem value="3">Grade 3</SelectItem>
                        <SelectItem value="4">Grade 4</SelectItem>
                        <SelectItem value="5">Grade 5</SelectItem>
                        <SelectItem value="6">Grade 6</SelectItem>
                        <SelectItem value="7">Grade 7</SelectItem>
                        <SelectItem value="8">Grade 8</SelectItem>
                        <SelectItem value="9">Grade 9</SelectItem>
                        <SelectItem value="10">Grade 10</SelectItem>
                        <SelectItem value="11">Grade 11</SelectItem>
                        <SelectItem value="12">Grade 12</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.grade.required && <p className="text-sm text-red-600">Grade is required</p>}
                  </div>
                )}

                {selectedRole === "child" && (
                  <div className="space-y-2">
                    <Label htmlFor="parentId">Parent ID (Optional)</Label>
                    <Input
                      id="parentId"
                      name="parentId"
                      type="text"
                      placeholder="Enter parent ID to link accounts"
                      value={inputs.parentId}
                      onChange={handleInput}
                      className="h-12"
                    />
                    <p className="text-xs text-gray-500">Leave empty if you'll link with parent later</p>
                  </div>
                )}

                {errors.custom_error && (
                  <Alert variant="destructive">
                    <AlertDescription>{errors.custom_error}</AlertDescription>
                  </Alert>
                )}

                <Button type="submit" className="w-full h-12 text-lg font-semibold" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      {getRoleIcon(selectedRole)}
                      <span className="ml-2">
                        Create {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} Account
                      </span>
                    </>
                  )}
                </Button>

                <div className="text-center pt-4">
                  <p className="text-gray-600">
                    Already have an account?{" "}
                    <Link href="/login" className="text-blue-600 hover:text-blue-800 font-semibold">
                      Sign in here
                    </Link>
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
