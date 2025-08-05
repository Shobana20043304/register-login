"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  User,
  GraduationCap,
  Bus,
  Bell,
  Calendar,
  BookOpen,
  Upload,
  Download,
  Clock,
  Mail,
  Settings,
  LogOut,
  FileText,
  Award,
  CheckCircle,
  XCircle,
  AlertCircle,
  MapPin,
  Phone,
} from "lucide-react"
import { isAuthenticated, logout, getUserData } from "@/lib/auth"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Camera, Save } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"

export default function ChildDashboard() {
  const router = useRouter()
  const { toast } = useToast()
  const [userData, setUserData] = useState<any>(null)
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false)
  const [showBusMap, setShowBusMap] = useState(false)
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    grade: "",
    parentName: "",
  })

  // Mock data - in real app, this would come from API
  const [studentData] = useState({
    name: "Emma Johnson",
    grade: "Grade 8",
    section: "A",
    rollNo: "08A015",
    avatar: "/placeholder.svg?height=80&width=80",
    attendance: {
      present: 18,
      absent: 2,
      late: 1,
      total: 21,
      percentage: 85.7,
    },
    busInfo: {
      number: "BUS-05",
      driver: "Mike Wilson",
      driverPhone: "+1 (555) 987-6543",
      route: "Route A",
      pickupTime: "7:30 AM",
      dropTime: "3:45 PM",
      eta: "15 mins",
    },
    grades: [
      { subject: "Mathematics", grade: "A", score: 92, teacher: "Ms. Smith" },
      { subject: "Science", grade: "A-", score: 88, teacher: "Mr. Davis" },
      { subject: "English", grade: "B+", score: 85, teacher: "Mrs. Wilson" },
      { subject: "History", grade: "A", score: 91, teacher: "Mr. Brown" },
      { subject: "Art", grade: "A+", score: 95, teacher: "Ms. Garcia" },
    ],
    assignments: [
      {
        id: 1,
        subject: "Mathematics",
        title: "Algebra Problem Set",
        dueDate: "2024-03-20",
        status: "pending",
        description: "Complete exercises 1-15 from Chapter 8",
      },
      {
        id: 2,
        subject: "Science",
        title: "Lab Report - Chemical Reactions",
        dueDate: "2024-03-18",
        status: "submitted",
        description: "Write a detailed report on the chemical reaction experiment",
      },
      {
        id: 3,
        subject: "English",
        title: "Essay on Climate Change",
        dueDate: "2024-03-25",
        status: "pending",
        description: "Write a 500-word essay on climate change impacts",
      },
    ],
    studyMaterials: [
      { id: 1, subject: "Mathematics", title: "Algebra Formulas", type: "PDF", size: "2.3 MB" },
      { id: 2, subject: "Science", title: "Chemistry Notes", type: "PDF", size: "1.8 MB" },
      { id: 3, subject: "English", title: "Grammar Rules", type: "DOC", size: "1.2 MB" },
      { id: 4, subject: "History", title: "World War II Timeline", type: "PPT", size: "5.1 MB" },
    ],
  })

  const [notifications] = useState([
    { id: 1, type: "assignment", message: "New assignment posted in Mathematics", time: "1 hour ago", read: false },
    { id: 2, type: "grade", message: "Science test results are now available", time: "3 hours ago", read: false },
    { id: 3, type: "event", message: "School sports day on March 22nd", time: "1 day ago", read: true },
    { id: 4, type: "bus", message: "Bus pickup time changed to 7:25 AM", time: "2 days ago", read: true },
  ])

  const handleEditInputChange = (field: string, value: string) => {
    setEditForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSaveProfile = () => {
    // Validate form
    if (!editForm.name.trim() || !editForm.email.trim()) {
      toast({
        title: "Validation Error",
        description: "Name and email are required fields",
        variant: "destructive",
      })
      return
    }

    // Update user data (in real app, this would be an API call)
    setUserData((prev: any) => ({
      ...prev,
      name: editForm.name,
      email: editForm.email,
    }))

    toast({
      title: "Profile Updated!",
      description: "Your profile has been successfully updated.",
    })

    setIsEditProfileOpen(false)
  }

  const handleTrackBusStudent = () => {
    setShowBusMap(true)
    toast({
      title: "Bus Tracking",
      description: `Tracking ${studentData.busInfo.number} - ETA: ${studentData.busInfo.eta}`,
    })
  }

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
      return
    }

    const user = getUserData()
    setUserData(user)
    setEditForm({
      name: user?.name || studentData.name,
      email: user?.email || "student@example.com",
      phone: "+1 (555) 123-4567",
      address: "123 Main Street, Springfield",
      grade: studentData.grade,
      parentName: "John Johnson",
    })
  }, [router])

  const handleLogout = () => {
    logout()
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    })
    router.push("/")
  }

  const handleSubmitAssignment = (assignmentId: number) => {
    toast({
      title: "Assignment Submitted",
      description: "Your assignment has been submitted successfully!",
    })
  }

  const handleDownloadMaterial = (materialTitle: string) => {
    toast({
      title: "Download Started",
      description: `Downloading ${materialTitle}...`,
    })
  }

  const handleTrackBus = () => {
    toast({
      title: "Bus Tracking",
      description: `Tracking ${studentData.busInfo.number} - ETA: ${studentData.busInfo.eta}`,
    })
  }

  if (!userData) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "submitted":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "overdue":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "submitted":
        return <CheckCircle className="h-4 w-4" />
      case "pending":
        return <Clock className="h-4 w-4" />
      case "overdue":
        return <XCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <GraduationCap className="h-8 w-8 text-green-600" />
                <h1 className="text-2xl font-bold text-gray-800">Student Dashboard</h1>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {notifications.filter((n) => !n.read).length}
                </Badge>
              </Button>

              <div className="flex items-center space-x-2">
                <Avatar>
                  <AvatarImage src={studentData.avatar || "/placeholder.svg"} />
                  <AvatarFallback>S</AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{studentData.name}</p>
                  <p className="text-xs text-gray-500">Student Account</p>
                </div>
              </div>

              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>My Profile</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <Avatar className="h-20 w-20 mx-auto mb-4">
                    <AvatarImage src={studentData.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-2xl">S</AvatarFallback>
                  </Avatar>
                  <h3 className="font-semibold">{studentData.name}</h3>
                  <p className="text-sm text-gray-500">
                    {studentData.grade} - Section {studentData.section}
                  </p>
                  <p className="text-xs text-gray-400">Roll No: {studentData.rollNo}</p>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span>{userData.email || "student@example.com"}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <GraduationCap className="h-4 w-4 text-gray-400" />
                    <span>{studentData.grade}</span>
                  </div>
                </div>

                <Dialog open={isEditProfileOpen} onOpenChange={setIsEditProfileOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Settings className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Edit Student Profile</DialogTitle>
                      <DialogDescription>Update your personal information</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="text-center">
                        <Avatar className="h-20 w-20 mx-auto mb-4">
                          <AvatarImage src={studentData.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="text-2xl">S</AvatarFallback>
                        </Avatar>
                        <Button variant="outline" size="sm">
                          <Camera className="h-4 w-4 mr-2" />
                          Change Photo
                        </Button>
                      </div>
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={editForm.name}
                          onChange={(e) => handleEditInputChange("name", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={editForm.email}
                          onChange={(e) => handleEditInputChange("email", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={editForm.phone}
                          onChange={(e) => handleEditInputChange("phone", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="address">Address</Label>
                        <Textarea
                          id="address"
                          value={editForm.address}
                          onChange={(e) => handleEditInputChange("address", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="grade">Grade</Label>
                        <Input
                          id="grade"
                          value={editForm.grade}
                          onChange={(e) => handleEditInputChange("grade", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="parentName">Parent Name</Label>
                        <Input
                          id="parentName"
                          value={editForm.parentName}
                          onChange={(e) => handleEditInputChange("parentName", e.target.value)}
                        />
                      </div>
                      <Button className="w-full" onClick={handleSaveProfile}>
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Attendance</span>
                    <span>{studentData.attendance.percentage}%</span>
                  </div>
                  <Progress value={studentData.attendance.percentage} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Average Grade</span>
                    <span>A-</span>
                  </div>
                  <Progress value={88} className="h-2" />
                </div>

                <div className="pt-2 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Present Days</span>
                    <span className="font-medium text-green-600">{studentData.attendance.present}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Absent Days</span>
                    <span className="font-medium text-red-600">{studentData.attendance.absent}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Late Days</span>
                    <span className="font-medium text-yellow-600">{studentData.attendance.late}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-6 text-center">
                  <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold">My Attendance</h3>
                  <p className="text-sm text-gray-500">{studentData.attendance.percentage}% present</p>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={handleTrackBusStudent}>
                <CardContent className="p-6 text-center">
                  <Bus className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <h3 className="font-semibold">My Bus</h3>
                  <p className="text-sm text-gray-500">{studentData.busInfo.number}</p>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-6 text-center">
                  <FileText className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <h3 className="font-semibold">Assignments</h3>
                  <p className="text-sm text-gray-500">
                    {studentData.assignments.filter((a) => a.status === "pending").length} pending
                  </p>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-6 text-center">
                  <Award className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <h3 className="font-semibold">Performance</h3>
                  <p className="text-sm text-gray-500">View grades</p>
                </CardContent>
              </Card>
            </div>

            {/* Main Tabs */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5" />
                  <span>Academic Dashboard</span>
                </CardTitle>
              </CardHeader>

              <CardContent>
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-6">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="attendance">Attendance</TabsTrigger>
                    <TabsTrigger value="assignments">Assignments</TabsTrigger>
                    <TabsTrigger value="grades">Grades</TabsTrigger>
                    <TabsTrigger value="materials">Materials</TabsTrigger>
                    <TabsTrigger value="bus">Bus Info</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-5 w-5 text-blue-600" />
                            <div>
                              <p className="text-sm font-medium">Attendance Rate</p>
                              <p className="text-2xl font-bold text-blue-600">{studentData.attendance.percentage}%</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <Award className="h-5 w-5 text-green-600" />
                            <div>
                              <p className="text-sm font-medium">Average Grade</p>
                              <p className="text-2xl font-bold text-green-600">A-</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <FileText className="h-5 w-5 text-purple-600" />
                            <div>
                              <p className="text-sm font-medium">Pending Tasks</p>
                              <p className="text-2xl font-bold text-purple-600">
                                {studentData.assignments.filter((a) => a.status === "pending").length}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Recent Grades</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {studentData.grades.slice(0, 3).map((grade, index) => (
                              <div key={index} className="flex items-center justify-between">
                                <span className="text-sm">{grade.subject}</span>
                                <div className="flex items-center space-x-2">
                                  <Badge variant="outline">{grade.grade}</Badge>
                                  <span className="text-sm font-medium">{grade.score}%</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Upcoming Assignments</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {studentData.assignments
                              .filter((a) => a.status === "pending")
                              .map((assignment) => (
                                <div key={assignment.id} className="flex items-center justify-between">
                                  <div>
                                    <p className="text-sm font-medium">{assignment.title}</p>
                                    <p className="text-xs text-gray-500">{assignment.subject}</p>
                                  </div>
                                  <Badge className={getStatusColor(assignment.status)}>
                                    {getStatusIcon(assignment.status)}
                                    <span className="ml-1">{assignment.status}</span>
                                  </Badge>
                                </div>
                              ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="attendance" className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Card>
                        <CardContent className="p-4 text-center">
                          <p className="text-2xl font-bold text-green-600">{studentData.attendance.present}</p>
                          <p className="text-sm text-gray-500">Present Days</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <p className="text-2xl font-bold text-red-600">{studentData.attendance.absent}</p>
                          <p className="text-sm text-gray-500">Absent Days</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <p className="text-2xl font-bold text-yellow-600">{studentData.attendance.late}</p>
                          <p className="text-sm text-gray-500">Late Days</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <p className="text-2xl font-bold text-blue-600">{studentData.attendance.total}</p>
                          <p className="text-sm text-gray-500">Total Days</p>
                        </CardContent>
                      </Card>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle>Monthly Attendance</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-center py-8 text-gray-500">
                          <Calendar className="h-12 w-12 mx-auto mb-4" />
                          <p>Attendance calendar view would be displayed here</p>
                          <p className="text-sm mt-2">Current month attendance: {studentData.attendance.percentage}%</p>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="assignments" className="space-y-4">
                    <div className="space-y-4">
                      {studentData.assignments.map((assignment) => (
                        <Card key={assignment.id}>
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  <h3 className="font-semibold">{assignment.title}</h3>
                                  <Badge className={getStatusColor(assignment.status)}>
                                    {getStatusIcon(assignment.status)}
                                    <span className="ml-1">{assignment.status}</span>
                                  </Badge>
                                </div>
                                <p className="text-sm text-gray-600 mb-2">{assignment.description}</p>
                                <div className="flex items-center space-x-4 text-sm text-gray-500">
                                  <span>Subject: {assignment.subject}</span>
                                  <span>Due: {assignment.dueDate}</span>
                                </div>
                              </div>
                              <div className="ml-4">
                                {assignment.status === "pending" ? (
                                  <Button size="sm" onClick={() => handleSubmitAssignment(assignment.id)}>
                                    <Upload className="h-4 w-4 mr-2" />
                                    Submit
                                  </Button>
                                ) : (
                                  <Button size="sm" variant="outline" disabled>
                                    <CheckCircle className="h-4 w-4 mr-2" />
                                    Submitted
                                  </Button>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="grades" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle>Academic Performance</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {studentData.grades.map((grade, index) => (
                            <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                              <div className="flex items-center space-x-3">
                                <BookOpen className="h-5 w-5 text-blue-600" />
                                <div>
                                  <p className="font-medium">{grade.subject}</p>
                                  <p className="text-sm text-gray-500">Teacher: {grade.teacher}</p>
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge className="mb-1">{grade.grade}</Badge>
                                <p className="text-sm text-gray-500">{grade.score}%</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="materials" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                          <Download className="h-5 w-5" />
                          <span>Study Materials</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {studentData.studyMaterials.map((material) => (
                            <div key={material.id} className="flex items-center justify-between p-4 border rounded-lg">
                              <div className="flex items-center space-x-3">
                                <FileText className="h-5 w-5 text-blue-600" />
                                <div>
                                  <p className="font-medium">{material.title}</p>
                                  <p className="text-sm text-gray-500">
                                    {material.subject} • {material.type} • {material.size}
                                  </p>
                                </div>
                              </div>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDownloadMaterial(material.title)}
                              >
                                <Download className="h-4 w-4 mr-2" />
                                Download
                              </Button>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="bus" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                          <Bus className="h-5 w-5" />
                          <span>My Bus Information</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium text-gray-500">Bus Number</p>
                            <p className="text-lg font-semibold">{studentData.busInfo.number}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500">Driver Name</p>
                            <p className="text-lg font-semibold">{studentData.busInfo.driver}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500">Route</p>
                            <p className="text-lg font-semibold">{studentData.busInfo.route}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500">Driver Contact</p>
                            <p className="text-lg font-semibold">{studentData.busInfo.driverPhone}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500">Pickup Time</p>
                            <p className="text-lg font-semibold">{studentData.busInfo.pickupTime}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500">Drop Time</p>
                            <p className="text-lg font-semibold">{studentData.busInfo.dropTime}</p>
                          </div>
                        </div>

                        <div className="pt-4">
                          <Button onClick={handleTrackBusStudent} className="w-full">
                            <Bus className="h-4 w-4 mr-2" />
                            Track My Bus Live
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      {/* Bus Tracking Map Dialog */}
      <Dialog open={showBusMap} onOpenChange={setShowBusMap}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Bus className="h-5 w-5" />
              <span>My Bus Live Location - {studentData.busInfo.number}</span>
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-gray-100 rounded-lg p-8 text-center min-h-[400px] flex flex-col justify-center">
              <MapPin className="h-20 w-20 text-green-600 mx-auto mb-4" />
              <h3 className="font-semibold text-xl mb-2">Bus {studentData.busInfo.number}</h3>
              <p className="text-gray-600 mb-2">Current Location:</p>
              <p className="font-medium text-lg">Main Street & Oak Avenue</p>
              <p className="text-sm text-gray-500 mt-2">
                Route: {studentData.busInfo.route} | Driver: {studentData.busInfo.driver}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-green-800 font-medium">ETA</p>
                  <p className="text-green-600 text-xl font-bold">{studentData.busInfo.eta}</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-blue-800 font-medium">Status</p>
                  <p className="text-blue-600 text-lg">On Time</p>
                </div>
              </div>
              <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                <p className="text-yellow-800 font-medium">Next Stop</p>
                <p className="text-yellow-600">Your School - Arriving in {studentData.busInfo.eta}</p>
              </div>
              <div className="mt-6 flex space-x-2">
                <Button className="flex-1 bg-transparent" variant="outline">
                  <MapPin className="h-4 w-4 mr-2" />
                  Open in Maps
                </Button>
                <Button className="flex-1 bg-transparent" variant="outline">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Driver
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
