"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Users, Shield, BookOpen, Bus, MessageSquare } from "lucide-react"
import { isAuthenticated, getUserRole } from "@/lib/auth"

export default function HomePage() {
  const router = useRouter()
  const [isAuth, setIsAuth] = useState(false)
  const [userRole, setUserRole] = useState<string | null>(null)

  useEffect(() => {
    const checkAuth = () => {
      const authenticated = isAuthenticated()
      setIsAuth(authenticated)
      if (authenticated) {
        const role = getUserRole()
        setUserRole(role)
        // Redirect to appropriate dashboard
        if (role === "parent") router.push("/parent-dashboard")
        else if (role === "child") router.push("/child-dashboard")
        else if (role === "admin") router.push("/admin-dashboard")
      }
    }
    checkAuth()
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-blue-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-800">Kidura</h1>
          </div>
          <div className="space-x-4">
            <Button variant="outline" onClick={() => router.push("/login")}>
              Login
            </Button>
            <Button onClick={() => router.push("/register")}>Register</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-800 mb-6">
            Welcome to <span className="text-blue-600">Kidura</span>
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            A comprehensive school management platform connecting parents, students, and administrators for seamless
            educational experience and communication.
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Parent Card */}
            <Card className="hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
              <CardHeader className="text-center">
                <Users className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <CardTitle className="text-2xl text-gray-800">Parents</CardTitle>
                <CardDescription className="text-gray-600">
                  Track your child's progress, attendance, and stay connected with school
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <BookOpen className="h-4 w-4" />
                  <span>Child Progress Tracking</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Bus className="h-4 w-4" />
                  <span>Real-time Bus Tracking</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MessageSquare className="h-4 w-4" />
                  <span>Direct Teacher Communication</span>
                </div>
                <Button className="w-full mt-4" onClick={() => router.push("/register?role=parent")}>
                  Register as Parent
                </Button>
              </CardContent>
            </Card>

            {/* Student Card */}
            <Card className="hover:shadow-xl transition-all duration-300 border-2 hover:border-green-200">
              <CardHeader className="text-center">
                <GraduationCap className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <CardTitle className="text-2xl text-gray-800">Students</CardTitle>
                <CardDescription className="text-gray-600">
                  Access your academic information, assignments, and school resources
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <BookOpen className="h-4 w-4" />
                  <span>View Assignments & Grades</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Bus className="h-4 w-4" />
                  <span>Bus Schedule & Tracking</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MessageSquare className="h-4 w-4" />
                  <span>School Announcements</span>
                </div>
                <Button
                  className="w-full mt-4 bg-green-600 hover:bg-green-700"
                  onClick={() => router.push("/register?role=child")}
                >
                  Register as Student
                </Button>
              </CardContent>
            </Card>

            {/* Admin Card */}
            <Card className="hover:shadow-xl transition-all duration-300 border-2 hover:border-purple-200">
              <CardHeader className="text-center">
                <Shield className="h-16 w-16 text-purple-600 mx-auto mb-4" />
                <CardTitle className="text-2xl text-gray-800">Administrators</CardTitle>
                <CardDescription className="text-gray-600">
                  Manage school operations, users, and system-wide communications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Users className="h-4 w-4" />
                  <span>User Management</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Bus className="h-4 w-4" />
                  <span>Bus Fleet Management</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MessageSquare className="h-4 w-4" />
                  <span>System-wide Communications</span>
                </div>
                <Button
                  className="w-full mt-4 bg-purple-600 hover:bg-purple-700"
                  onClick={() => router.push("/register?role=admin")}
                >
                  Register as Admin
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white/50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Choose Kidura?</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Academic Tracking</h4>
              <p className="text-gray-600 text-sm">Real-time academic progress monitoring</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Bus className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Live Bus Tracking</h4>
              <p className="text-gray-600 text-sm">GPS-enabled real-time bus location</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <MessageSquare className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Instant Communication</h4>
              <p className="text-gray-600 text-sm">Direct messaging between all stakeholders</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Shield className="h-8 w-8 text-orange-600" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Secure Platform</h4>
              <p className="text-gray-600 text-sm">Enterprise-grade security and privacy</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
