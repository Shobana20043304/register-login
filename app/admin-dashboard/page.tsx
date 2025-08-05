"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Shield,
  Users,
  Bus,
  MessageSquare,
  Bell,
  Calendar,
  BookOpen,
  TrendingUp,
  UserPlus,
  Settings,
  LogOut,
  Edit,
  Trash2,
  Send,
  Download,
  Upload,
  MapPin,
  Plus,
  Search,
  Camera,
  Save,
  Phone,
} from "lucide-react"
import { isAuthenticated, logout, getUserData } from "@/lib/auth"
import { useToast } from "@/hooks/use-toast"

export default function AdminDashboard() {
  const router = useRouter()
  const { toast } = useToast()
  const [userData, setUserData] = useState<any>(null)
  const [selectedTab, setSelectedTab] = useState("overview")
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false)
  const [showBusMap, setShowBusMap] = useState(false)
  const [selectedBusForTracking, setSelectedBusForTracking] = useState<any>(null)
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    department: "",
  })

  // Mock data - in real app, this would come from API
  const [stats] = useState({
    totalStudents: 1247,
    totalParents: 892,
    totalTeachers: 67,
    totalBuses: 15,
    presentToday: 1156,
    absentToday: 91,
    busesActive: 13,
    pendingMessages: 23,
  })

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@parent.com",
      role: "parent",
      status: "active",
      joinDate: "2024-01-15",
      children: ["Emma Smith", "James Smith"],
    },
    {
      id: 2,
      name: "Emma Smith",
      email: "emma.smith@student.com",
      role: "child",
      status: "active",
      joinDate: "2024-01-15",
      grade: "Grade 8",
      parent: "John Smith",
    },
    {
      id: 3,
      name: "Sarah Johnson",
      email: "sarah.j@teacher.com",
      role: "teacher",
      status: "active",
      joinDate: "2023-08-20",
      subject: "Mathematics",
    },
  ])

  const [buses] = useState([
    {
      id: 1,
      number: "BUS-01",
      route: "Route A",
      driver: "Mike Wilson",
      driverPhone: "+1 (555) 123-4567",
      capacity: 45,
      currentLoad: 38,
      status: "active",
      lastLocation: "Main Street & Oak Ave",
    },
    {
      id: 2,
      number: "BUS-02",
      route: "Route B",
      driver: "Sarah Davis",
      driverPhone: "+1 (555) 234-5678",
      capacity: 50,
      currentLoad: 42,
      status: "active",
      lastLocation: "School Parking Lot",
    },
    {
      id: 3,
      number: "BUS-03",
      route: "Route C",
      driver: "Tom Brown",
      driverPhone: "+1 (555) 345-6789",
      capacity: 40,
      currentLoad: 0,
      status: "maintenance",
      lastLocation: "Maintenance Garage",
    },
  ])

  const [notifications] = useState([
    { id: 1, type: "system", message: "System backup completed successfully", time: "1 hour ago", read: false },
    { id: 2, type: "user", message: "New parent registration: Mary Johnson", time: "2 hours ago", read: false },
    { id: 3, type: "bus", message: "Bus-05 reported mechanical issue", time: "3 hours ago", read: true },
    { id: 4, type: "academic", message: "Monthly attendance report generated", time: "1 day ago", read: true },
  ])

  const [isAddUserDialogOpen, setIsAddUserDialogOpen] = useState(false)
  const [newUserForm, setNewUserForm] = useState({
    name: "",
    email: "",
    role: "",
    password: "defaultPassword123", // You might want to generate this or let user set it
  })

  const [notificationForm, setNotificationForm] = useState({
    recipients: "",
    subject: "",
    message: "",
  })

  const [sentNotifications, setSentNotifications] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
      return
    }

    const user = getUserData()
    setUserData(user)
    setEditForm({
      name: user?.name || "",
      email: user?.email || "",
      phone: "+1 (555) 123-4567",
      address: "123 Admin Street, Springfield",
      department: "Administration",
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

  const handleAddUser = (role: string) => {
    toast({
      title: "Add User",
      description: `Opening form to add new ${role}`,
    })
  }

  const handleEditUser = (userId: number) => {
    toast({
      title: "Edit User",
      description: `Editing user with ID: ${userId}`,
    })
  }

  const handleDeleteUser = (userId: number) => {
    toast({
      title: "Delete User",
      description: `User with ID: ${userId} has been deleted`,
      variant: "destructive",
    })
  }

  const handleSendNotification = () => {
    // Validate form
    if (!notificationForm.recipients || !notificationForm.subject.trim() || !notificationForm.message.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields before sending",
        variant: "destructive",
      })
      return
    }

    try {
      // Create notification object
      const newNotification = {
        id: Date.now(),
        recipients: notificationForm.recipients,
        subject: notificationForm.subject,
        message: notificationForm.message,
        timestamp: new Date().toISOString(),
        status: "sent",
        recipientCount: getRecipientCount(notificationForm.recipients),
      }

      // Add to sent notifications
      setSentNotifications((prev) => [newNotification, ...prev])

      // Simulate sending to recipients (in real app, this would be an API call)
      const recipientText = getRecipientText(notificationForm.recipients)

      toast({
        title: "Notification Sent Successfully!",
        description: `Message "${notificationForm.subject}" sent to ${recipientText}`,
      })

      // Reset form
      setNotificationForm({
        recipients: "",
        subject: "",
        message: "",
      })
    } catch (error) {
      toast({
        title: "Error Sending Notification",
        description: "There was an error sending the notification. Please try again.",
        variant: "destructive",
      })
    }
  }

  const getRecipientCount = (recipients: string) => {
    switch (recipients) {
      case "all-parents":
        return stats.totalParents
      case "all-students":
        return stats.totalStudents
      case "all-teachers":
        return stats.totalTeachers
      case "specific-class":
        return 25 // Mock class size
      case "specific-bus":
        return 40 // Mock bus capacity
      default:
        return 0
    }
  }

  const getRecipientText = (recipients: string) => {
    switch (recipients) {
      case "all-parents":
        return `all parents (${stats.totalParents} recipients)`
      case "all-students":
        return `all students (${stats.totalStudents} recipients)`
      case "all-teachers":
        return `all teachers (${stats.totalTeachers} recipients)`
      case "specific-class":
        return "Grade 8-A students (25 recipients)"
      case "specific-bus":
        return "Bus Route A passengers (40 recipients)"
      default:
        return "selected recipients"
    }
  }

  const handleNotificationInputChange = (field: string, value: string) => {
    setNotificationForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleTrackBus = () => {
    toast({
      title: "Attendance",
      description: "Opening attendance marking interface",
    })
  }

  const handleMarkAttendance = () => {
    toast({
      title: "Attendance",
      description: "Opening attendance marking interface",
    })
  }

  const handleNewUserInputChange = (field: string, value: string) => {
    setNewUserForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleCreateUser = async () => {
    // Validate form
    if (!newUserForm.name.trim() || !newUserForm.email.trim() || !newUserForm.role) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    try {
      const newUser = {
        id: Date.now(), // Simple ID generation
        name: newUserForm.name,
        email: newUserForm.email,
        role: newUserForm.role,
        status: "active",
        joinDate: new Date().toISOString().split("T")[0],
        ...(newUserForm.role === "child" && { grade: "Grade 1", parent: "TBD" }),
        ...(newUserForm.role === "parent" && { children: [] }),
        ...(newUserForm.role === "teacher" && { subject: "TBD" }),
      }

      // Update users state
      setUsers((prevUsers) => [...prevUsers, newUser])

      toast({
        title: "User Created Successfully!",
        description: `${newUserForm.name} has been added as a ${newUserForm.role}`,
      })

      // Reset form and close dialog
      setNewUserForm({
        name: "",
        email: "",
        role: "",
        password: "defaultPassword123",
      })
      setIsAddUserDialogOpen(false)
    } catch (error) {
      toast({
        title: "Error Creating User",
        description: "There was an error creating the user. Please try again.",
        variant: "destructive",
      })
    }
  }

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

  const handleTrackBusAdmin = (bus: any) => {
    setSelectedBusForTracking(bus)
    setShowBusMap(true)
    toast({
      title: "Bus Tracking",
      description: `Tracking ${bus.number} - Current location: ${bus.lastLocation}`,
    })
  }

  if (!userData) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "parent":
        return "bg-blue-100 text-blue-800"
      case "child":
        return "bg-green-100 text-green-800"
      case "teacher":
        return "bg-purple-100 text-purple-800"
      case "admin":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      case "maintenance":
        return "bg-yellow-100 text-yellow-800"
      case "suspended":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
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
                <Shield className="h-8 w-8 text-purple-600" />
                <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {notifications.filter((n) => !n.read).length}
                </Badge>
              </Button>

              <Dialog open={isEditProfileOpen} onOpenChange={setIsEditProfileOpen}>
                <DialogTrigger asChild>
                  <div className="flex items-center space-x-2 cursor-pointer">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg?height=32&width=32" />
                      <AvatarFallback>A</AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block">
                      <p className="text-sm font-medium">{userData?.name || "Administrator"}</p>
                      <p className="text-xs text-gray-500">Admin Account</p>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Edit Admin Profile</DialogTitle>
                    <DialogDescription>Update your administrative information</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="text-center">
                      <Avatar className="h-20 w-20 mx-auto mb-4">
                        <AvatarImage src="/placeholder.svg?height=80&width=80" />
                        <AvatarFallback className="text-2xl">A</AvatarFallback>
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
                      <Label htmlFor="department">Department</Label>
                      <Input
                        id="department"
                        value={editForm.department}
                        onChange={(e) => handleEditInputChange("department", e.target.value)}
                      />
                    </div>
                    <Button className="w-full" onClick={handleSaveProfile}>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Users className="h-8 w-8 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Students</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.totalStudents}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Users className="h-8 w-8 text-green-600" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Parents</p>
                  <p className="text-2xl font-bold text-green-600">{stats.totalParents}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Bus className="h-8 w-8 text-purple-600" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Active Buses</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {stats.busesActive}/{stats.totalBuses}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Calendar className="h-8 w-8 text-orange-600" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Present Today</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.presentToday}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleAddUser("parent")}>
            <CardContent className="p-6 text-center">
              <UserPlus className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-semibold">Add Parent</h3>
              <p className="text-sm text-gray-500">Create parent account</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleAddUser("child")}>
            <CardContent className="p-6 text-center">
              <UserPlus className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <h3 className="font-semibold">Add Student</h3>
              <p className="text-sm text-gray-500">Create student account</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={handleMarkAttendance}>
            <CardContent className="p-6 text-center">
              <Calendar className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <h3 className="font-semibold">Mark Attendance</h3>
              <p className="text-sm text-gray-500">Daily attendance</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={handleSendNotification}>
            <CardContent className="p-6 text-center">
              <Send className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <h3 className="font-semibold">Send Alert</h3>
              <p className="text-sm text-gray-500">Broadcast message</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Settings className="h-5 w-5" />
              <span>System Management</span>
            </CardTitle>
          </CardHeader>

          <CardContent>
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="users">Manage Users</TabsTrigger>
                <TabsTrigger value="buses">Manage Buses</TabsTrigger>
                <TabsTrigger value="attendance">Attendance</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="reports">Reports</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Today's Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between">
                        <span>Students Present</span>
                        <span className="font-semibold text-green-600">{stats.presentToday}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Students Absent</span>
                        <span className="font-semibold text-red-600">{stats.absentToday}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Buses Active</span>
                        <span className="font-semibold text-blue-600">{stats.busesActive}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pending Messages</span>
                        <span className="font-semibold text-orange-600">{stats.pendingMessages}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Recent Activities</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {notifications.slice(0, 4).map((notification) => (
                          <div key={notification.id} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                            <div className="flex-1">
                              <p className="text-sm">{notification.message}</p>
                              <p className="text-xs text-gray-500">{notification.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="users" className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input placeholder="Search users..." className="pl-10 w-64" />
                    </div>
                    <Select>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Filter by role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Roles</SelectItem>
                        <SelectItem value="parent">Parents</SelectItem>
                        <SelectItem value="child">Students</SelectItem>
                        <SelectItem value="teacher">Teachers</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Dialog open={isAddUserDialogOpen} onOpenChange={setIsAddUserDialogOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Add User
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Add New User</DialogTitle>
                        <DialogDescription>Create a new user account</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            placeholder="Enter full name"
                            value={newUserForm.name}
                            onChange={(e) => handleNewUserInputChange("name", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="Enter email"
                            value={newUserForm.email}
                            onChange={(e) => handleNewUserInputChange("email", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="role">Role *</Label>
                          <Select
                            value={newUserForm.role}
                            onValueChange={(value) => handleNewUserInputChange("role", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="parent">Parent</SelectItem>
                              <SelectItem value="child">Student</SelectItem>
                              <SelectItem value="teacher">Teacher</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button className="w-full" onClick={handleCreateUser}>
                          Create User
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="space-y-4">
                  {users.map((user) => (
                    <Card key={user.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <Avatar>
                              <AvatarImage src={`/placeholder.svg?height=40&width=40&query=${user.role}`} />
                              <AvatarFallback>
                                {user.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-semibold">{user.name}</h3>
                              <p className="text-sm text-gray-500">{user.email}</p>
                              <div className="flex items-center space-x-2 mt-1">
                                <Badge className={getRoleColor(user.role)}>{user.role}</Badge>
                                <Badge className={getStatusColor(user.status)}>{user.status}</Badge>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Button size="sm" variant="outline" onClick={() => handleEditUser(user.id)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleDeleteUser(user.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        {user.role === "parent" && user.children && (
                          <div className="mt-3 pt-3 border-t">
                            <p className="text-sm text-gray-500">Children: {user.children.join(", ")}</p>
                          </div>
                        )}

                        {user.role === "child" && (
                          <div className="mt-3 pt-3 border-t">
                            <p className="text-sm text-gray-500">
                              Grade: {user.grade} | Parent: {user.parent}
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="buses" className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Bus Fleet Management</h3>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Bus
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {buses.map((bus) => (
                    <Card key={bus.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-semibold text-lg">{bus.number}</h3>
                          <Badge className={getStatusColor(bus.status)}>{bus.status}</Badge>
                        </div>

                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Route:</span>
                            <span className="font-medium">{bus.route}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Driver:</span>
                            <span className="font-medium">{bus.driver}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Capacity:</span>
                            <span className="font-medium">
                              {bus.currentLoad}/{bus.capacity}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Contact:</span>
                            <span className="font-medium">{bus.driverPhone}</span>
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t">
                          <p className="text-xs text-gray-500 mb-2">Last Location:</p>
                          <p className="text-sm font-medium">{bus.lastLocation}</p>
                        </div>

                        <div className="mt-4 flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 bg-transparent"
                            onClick={() => handleTrackBusAdmin(bus)}
                          >
                            <MapPin className="h-4 w-4 mr-1" />
                            Track
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="attendance" className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Attendance Management</h3>
                  <div className="flex space-x-2">
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Bulk Upload
                    </Button>
                    <Button onClick={handleMarkAttendance}>
                      <Calendar className="h-4 w-4 mr-2" />
                      Mark Attendance
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <p className="text-3xl font-bold text-green-600">{stats.presentToday}</p>
                      <p className="text-sm text-gray-500">Present Today</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6 text-center">
                      <p className="text-3xl font-bold text-red-600">{stats.absentToday}</p>
                      <p className="text-sm text-gray-500">Absent Today</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6 text-center">
                      <p className="text-3xl font-bold text-blue-600">
                        {Math.round((stats.presentToday / (stats.presentToday + stats.absentToday)) * 100)}%
                      </p>
                      <p className="text-sm text-gray-500">Attendance Rate</p>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Attendance Reports</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8 text-gray-500">
                      <Calendar className="h-12 w-12 mx-auto mb-4" />
                      <p>Attendance management interface would be displayed here</p>
                      <p className="text-sm mt-2">View daily, weekly, and monthly attendance reports</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Send Notification</CardTitle>
                    <CardDescription>Broadcast messages to parents, students, or specific groups</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="recipients">Recipients</Label>
                      <Select
                        value={notificationForm.recipients}
                        onValueChange={(value) => handleNotificationInputChange("recipients", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select recipients" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all-parents">All Parents ({stats.totalParents} recipients)</SelectItem>
                          <SelectItem value="all-students">All Students ({stats.totalStudents} recipients)</SelectItem>
                          <SelectItem value="all-teachers">All Teachers ({stats.totalTeachers} recipients)</SelectItem>
                          <SelectItem value="specific-class">Grade 8-A (25 students)</SelectItem>
                          <SelectItem value="specific-bus">Bus Route A (40 passengers)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        placeholder="Enter notification subject"
                        value={notificationForm.subject}
                        onChange={(e) => handleNotificationInputChange("subject", e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Enter your message here..."
                        className="min-h-[100px]"
                        value={notificationForm.message}
                        onChange={(e) => handleNotificationInputChange("message", e.target.value)}
                      />
                    </div>

                    <Button onClick={handleSendNotification} className="w-full">
                      <Send className="h-4 w-4 mr-2" />
                      Send Notification
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Sent Notifications</CardTitle>
                    <CardDescription>Recently sent notifications and system alerts</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {/* Show sent notifications first */}
                      {sentNotifications.map((notification) => (
                        <div
                          key={notification.id}
                          className="flex items-start justify-between p-3 border rounded-lg bg-green-50"
                        >
                          <div className="flex-1">
                            <p className="text-sm font-medium text-green-800">✓ {notification.subject}</p>
                            <p className="text-xs text-green-600 mb-1">{notification.message}</p>
                            <p className="text-xs text-gray-500">
                              Sent to {getRecipientText(notification.recipients)} •{" "}
                              {new Date(notification.timestamp).toLocaleString()}
                            </p>
                          </div>
                          <Badge className="bg-green-100 text-green-800">Sent</Badge>
                        </div>
                      ))}

                      {/* Show system notifications */}
                      {notifications.map((notification) => (
                        <div key={notification.id} className="flex items-start justify-between p-3 border rounded-lg">
                          <div className="flex-1">
                            <p className="text-sm font-medium">{notification.message}</p>
                            <p className="text-xs text-gray-500">{notification.time}</p>
                          </div>
                          <Badge variant={notification.read ? "secondary" : "default"}>
                            {notification.read ? "Read" : "Unread"}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reports" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-6 text-center">
                      <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <h3 className="font-semibold">Attendance Report</h3>
                      <p className="text-sm text-gray-500 mb-4">Monthly attendance summary</p>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-6 text-center">
                      <Bus className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <h3 className="font-semibold">Bus Usage Report</h3>
                      <p className="text-sm text-gray-500 mb-4">Fleet utilization analysis</p>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-6 text-center">
                      <BookOpen className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <h3 className="font-semibold">Academic Report</h3>
                      <p className="text-sm text-gray-500 mb-4">Performance trends</p>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-6 text-center">
                      <Users className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                      <h3 className="font-semibold">User Activity Report</h3>
                      <p className="text-sm text-gray-500 mb-4">System usage statistics</p>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-6 text-center">
                      <MessageSquare className="h-8 w-8 text-red-600 mx-auto mb-2" />
                      <h3 className="font-semibold">Communication Report</h3>
                      <p className="text-sm text-gray-500 mb-4">Message analytics</p>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-6 text-center">
                      <Settings className="h-8 w-8 text-gray-600 mx-auto mb-2" />
                      <h3 className="font-semibold">System Report</h3>
                      <p className="text-sm text-gray-500 mb-4">System health & performance</p>
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
        {/* Bus Tracking Map Dialog */}
        <Dialog open={showBusMap} onOpenChange={setShowBusMap}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2">
                <Bus className="h-5 w-5" />
                <span>Live Bus Tracking - {selectedBusForTracking?.number}</span>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="bg-gray-100 rounded-lg p-8 text-center min-h-[400px] flex flex-col justify-center">
                <MapPin className="h-20 w-20 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-2">Bus {selectedBusForTracking?.number}</h3>
                <p className="text-gray-600 mb-2">Current Location:</p>
                <p className="font-medium text-lg">{selectedBusForTracking?.lastLocation}</p>
                <p className="text-sm text-gray-500 mt-2">
                  Route: {selectedBusForTracking?.route} | Driver: {selectedBusForTracking?.driver}
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-blue-800 font-medium">Capacity</p>
                    <p className="text-blue-600 text-lg">
                      {selectedBusForTracking?.currentLoad}/{selectedBusForTracking?.capacity}
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-green-800 font-medium">Status</p>
                    <p className="text-green-600 text-lg capitalize">{selectedBusForTracking?.status}</p>
                  </div>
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
    </div>
  )
}
