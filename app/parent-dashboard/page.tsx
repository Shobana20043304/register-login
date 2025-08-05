"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  User,
  Users,
  Bus,
  MessageSquare,
  Bell,
  Calendar,
  BookOpen,
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  Settings,
  LogOut,
  Eye,
  Download,
  Send,
  Bot,
  X,
  Save,
  Camera,
  Award,
  Activity,
} from "lucide-react"
import { isAuthenticated, logout, getUserData } from "@/lib/auth"
import { useToast } from "@/hooks/use-toast"

export default function ParentDashboard() {
  const router = useRouter()
  const { toast } = useToast()
  const [userData, setUserData] = useState<any>(null)
  const [selectedChild, setSelectedChild] = useState(0)
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false)
  const [isChatbotOpen, setIsChatbotOpen] = useState(false)
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false)
  const [showBusMap, setShowBusMap] = useState(false)
  const [messageForm, setMessageForm] = useState({
    recipient: "",
    subject: "",
    message: "",
  })
  const [sentMessages, setSentMessages] = useState<any[]>([])
  const [chatMessages, setChatMessages] = useState<any[]>([
    {
      id: 1,
      sender: "bot",
      message:
        "Hello! I'm here to help you with any questions about your child's education. How can I assist you today?",
      timestamp: new Date().toISOString(),
    },
  ])
  const [chatInput, setChatInput] = useState("")
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    emergencyContact: "",
  })
  const chatEndRef = useRef<HTMLDivElement>(null)

  // Mock data - in real app, this would come from API
  const [children] = useState([
    {
      id: 1,
      name: "Emma Johnson",
      grade: "Grade 8",
      section: "A",
      rollNo: "08A015",
      avatar: "/placeholder.svg?height=40&width=40",
      dateOfBirth: "2010-05-15",
      bloodGroup: "A+",
      address: "123 Main Street, Springfield",
      parentContact: "+1 (555) 123-4567",
      emergencyContact: "+1 (555) 987-6543",
      medicalInfo: "No known allergies",
      attendance: { present: 18, absent: 2, late: 1, total: 21 },
      busInfo: {
        number: "BUS-05",
        driver: "Mike Wilson",
        route: "Route A",
        eta: "15 mins",
        currentLocation: { lat: 40.7128, lng: -74.006, address: "5th Avenue & 42nd Street" },
      },
      recentGrades: [
        { subject: "Mathematics", grade: "A", score: 92, teacher: "Ms. Smith" },
        { subject: "Science", grade: "A-", score: 88, teacher: "Mr. Davis" },
        { subject: "English", grade: "B+", score: 85, teacher: "Mrs. Wilson" },
        { subject: "History", grade: "A", score: 91, teacher: "Mr. Brown" },
        { subject: "Art", grade: "A+", score: 95, teacher: "Ms. Garcia" },
      ],
      activities: [
        { name: "Math Club", role: "Member", schedule: "Tuesdays 3:30 PM" },
        { name: "School Choir", role: "Alto", schedule: "Thursdays 4:00 PM" },
      ],
      achievements: [
        { title: "Honor Roll", date: "2024-02-15", description: "Academic Excellence" },
        { title: "Science Fair Winner", date: "2024-01-20", description: "1st Place in Grade 8" },
      ],
    },
    {
      id: 2,
      name: "James Johnson",
      grade: "Grade 5",
      section: "B",
      rollNo: "05B022",
      avatar: "/placeholder.svg?height=40&width=40",
      dateOfBirth: "2014-08-22",
      bloodGroup: "O+",
      address: "123 Main Street, Springfield",
      parentContact: "+1 (555) 123-4567",
      emergencyContact: "+1 (555) 987-6543",
      medicalInfo: "Mild asthma - inhaler required",
      attendance: { present: 19, absent: 1, late: 1, total: 21 },
      busInfo: {
        number: "BUS-03",
        driver: "Sarah Davis",
        route: "Route B",
        eta: "8 mins",
        currentLocation: { lat: 40.7589, lng: -73.9851, address: "Central Park West & 72nd Street" },
      },
      recentGrades: [
        { subject: "Mathematics", grade: "B+", score: 87, teacher: "Mr. Thompson" },
        { subject: "Science", grade: "A", score: 91, teacher: "Ms. Lee" },
        { subject: "English", grade: "A-", score: 89, teacher: "Mrs. Clark" },
        { subject: "Social Studies", grade: "B+", score: 86, teacher: "Mr. White" },
        { subject: "PE", grade: "A", score: 93, teacher: "Coach Martinez" },
      ],
      activities: [
        { name: "Soccer Team", role: "Forward", schedule: "Mon/Wed 3:30 PM" },
        { name: "Art Club", role: "Member", schedule: "Fridays 3:00 PM" },
      ],
      achievements: [
        { title: "Perfect Attendance", date: "2024-01-31", description: "January 2024" },
        { title: "Soccer MVP", date: "2024-02-10", description: "Outstanding Performance" },
      ],
    },
  ])

  const [notifications] = useState([
    { id: 1, type: "fee", message: "School fee payment due on March 15th", time: "2 hours ago", read: false },
    {
      id: 2,
      type: "event",
      message: "Parent-Teacher meeting scheduled for March 20th",
      time: "1 day ago",
      read: false,
    },
    { id: 3, type: "bus", message: "Bus route change notification", time: "2 days ago", read: true },
    { id: 4, type: "academic", message: "Mid-term exam results published", time: "3 days ago", read: true },
  ])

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
      address: "123 Main Street, Springfield",
      emergencyContact: "+1 (555) 987-6543",
    })
  }, [router])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [chatMessages])

  const handleLogout = () => {
    logout()
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    })
    router.push("/")
  }

  const handleTrackBus = () => {
    setShowBusMap(true)
    toast({
      title: "Bus Tracking",
      description: `Tracking ${children[selectedChild].busInfo.number} - ETA: ${children[selectedChild].busInfo.eta}`,
    })
  }

  const handleViewChild = (childIndex: number) => {
    setSelectedChild(childIndex)
    toast({
      title: "Child Profile",
      description: `Viewing ${children[childIndex].name}'s profile`,
    })
  }

  const handleSendMessage = () => {
    setIsMessageDialogOpen(true)
  }

  const handleOpenChatbot = () => {
    setIsChatbotOpen(true)
  }

  const handleMessageInputChange = (field: string, value: string) => {
    setMessageForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleEditInputChange = (field: string, value: string) => {
    setEditForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSendNewMessage = () => {
    // Validate form
    if (!messageForm.recipient || !messageForm.subject.trim() || !messageForm.message.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields before sending",
        variant: "destructive",
      })
      return
    }

    try {
      // Create message object
      const newMessage = {
        id: Date.now(),
        recipient: messageForm.recipient,
        subject: messageForm.subject,
        message: messageForm.message,
        timestamp: new Date().toISOString(),
        status: "sent",
        from: userData.name || "Parent",
      }

      // Add to sent messages
      setSentMessages((prev) => [newMessage, ...prev])

      toast({
        title: "Message Sent Successfully!",
        description: `Your message "${messageForm.subject}" has been sent to ${messageForm.recipient}`,
      })

      // Reset form and close dialog
      setMessageForm({
        recipient: "",
        subject: "",
        message: "",
      })
      setIsMessageDialogOpen(false)
    } catch (error) {
      toast({
        title: "Error Sending Message",
        description: "There was an error sending the message. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleSendChatMessage = () => {
    if (!chatInput.trim()) return

    const userMessage = {
      id: Date.now(),
      sender: "user",
      message: chatInput,
      timestamp: new Date().toISOString(),
    }

    setChatMessages((prev) => [...prev, userMessage])
    setChatInput("")

    // Simulate bot response
    setTimeout(() => {
      const botResponses = [
        "Thank you for your message. I'll help you with that right away!",
        "I understand your concern. Let me provide you with some information.",
        "That's a great question! Here's what I can tell you about that.",
        "I'll make sure to pass this information to the relevant teacher.",
        "Is there anything specific about your child's progress you'd like to know?",
        "I can help you schedule a meeting with the teacher if needed.",
        "Your child is doing well! Would you like more details about their performance?",
      ]

      const botMessage = {
        id: Date.now() + 1,
        sender: "bot",
        message: botResponses[Math.floor(Math.random() * botResponses.length)],
        timestamp: new Date().toISOString(),
      }

      setChatMessages((prev) => [...prev, botMessage])
    }, 1000)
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

  if (!userData) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  const currentChild = children[selectedChild]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Users className="h-8 w-8 text-blue-600" />
                <h1 className="text-2xl font-bold text-gray-800">Parent Dashboard</h1>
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
                  <AvatarImage src="/placeholder.svg?height=32&width=32" />
                  <AvatarFallback>P</AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{userData.name || "Parent"}</p>
                  <p className="text-xs text-gray-500">Parent Account</p>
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
                    <AvatarImage src="/placeholder.svg?height=80&width=80" />
                    <AvatarFallback className="text-2xl">P</AvatarFallback>
                  </Avatar>
                  <h3 className="font-semibold">{userData.name || "Parent Name"}</h3>
                  <p className="text-sm text-gray-500">Parent Account</p>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span>{userData.email || "parent@example.com"}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span>+1 (555) 123-4567</span>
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
                      <DialogTitle>Edit Profile</DialogTitle>
                      <DialogDescription>Update your personal information</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="text-center">
                        <Avatar className="h-20 w-20 mx-auto mb-4">
                          <AvatarImage src="/placeholder.svg?height=80&width=80" />
                          <AvatarFallback className="text-2xl">P</AvatarFallback>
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
                        <Label htmlFor="emergency">Emergency Contact</Label>
                        <Input
                          id="emergency"
                          value={editForm.emergencyContact}
                          onChange={(e) => handleEditInputChange("emergencyContact", e.target.value)}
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

            {/* Children List */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>My Children</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {children.map((child, index) => (
                  <div
                    key={child.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedChild === index ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => handleViewChild(index)}
                  >
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={child.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {child.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{child.name}</p>
                        <p className="text-xs text-gray-500">
                          {child.grade} - {child.section}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleViewChild(selectedChild)}
              >
                <CardContent className="p-6 text-center">
                  <Eye className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold">View My Child</h3>
                  <p className="text-sm text-gray-500">Academic details</p>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={handleTrackBus}>
                <CardContent className="p-6 text-center">
                  <Bus className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <h3 className="font-semibold">Track Bus</h3>
                  <p className="text-sm text-gray-500">Live location</p>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={handleOpenChatbot}>
                <CardContent className="p-6 text-center">
                  <MessageSquare className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <h3 className="font-semibold">Messages</h3>
                  <p className="text-sm text-gray-500">Chat with teachers</p>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-6 text-center">
                  <Download className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                  <h3 className="font-semibold">Reports</h3>
                  <p className="text-sm text-gray-500">Download PDF</p>
                </CardContent>
              </Card>
            </div>

            {/* Child Details Tabs */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={currentChild.avatar || "/placeholder.svg"} />
                      <AvatarFallback>
                        {currentChild.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle>{currentChild.name}</CardTitle>
                      <CardDescription>
                        {currentChild.grade} - Section {currentChild.section} | Roll No: {currentChild.rollNo}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant="secondary">{currentChild.grade}</Badge>
                </div>
              </CardHeader>

              <CardContent>
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-6">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="details">Child Details</TabsTrigger>
                    <TabsTrigger value="attendance">Attendance</TabsTrigger>
                    <TabsTrigger value="bus">Bus Info</TabsTrigger>
                    <TabsTrigger value="grades">Grades</TabsTrigger>
                    <TabsTrigger value="messages">Messages</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-5 w-5 text-blue-600" />
                            <div>
                              <p className="text-sm font-medium">Attendance Rate</p>
                              <p className="text-2xl font-bold text-blue-600">
                                {Math.round((currentChild.attendance.present / currentChild.attendance.total) * 100)}%
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <TrendingUp className="h-5 w-5 text-green-600" />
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
                            <Bus className="h-5 w-5 text-purple-600" />
                            <div>
                              <p className="text-sm font-medium">Bus ETA</p>
                              <p className="text-2xl font-bold text-purple-600">{currentChild.busInfo.eta}</p>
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
                            {currentChild.recentGrades.slice(0, 3).map((grade, index) => (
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
                          <CardTitle className="text-lg">Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <Button className="w-full justify-start" onClick={handleTrackBus}>
                            <MapPin className="h-4 w-4 mr-2" />
                            Track Bus Location
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full justify-start bg-transparent"
                            onClick={handleSendMessage}
                          >
                            <Send className="h-4 w-4 mr-2" />
                            Message Teacher
                          </Button>
                          <Button variant="outline" className="w-full justify-start bg-transparent">
                            <Download className="h-4 w-4 mr-2" />
                            Download Report Card
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="details" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <User className="h-5 w-5" />
                            <span>Personal Information</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label className="text-sm font-medium text-gray-500">Full Name</Label>
                              <p className="font-semibold">{currentChild.name}</p>
                            </div>
                            <div>
                              <Label className="text-sm font-medium text-gray-500">Roll Number</Label>
                              <p className="font-semibold">{currentChild.rollNo}</p>
                            </div>
                            <div>
                              <Label className="text-sm font-medium text-gray-500">Date of Birth</Label>
                              <p className="font-semibold">{currentChild.dateOfBirth}</p>
                            </div>
                            <div>
                              <Label className="text-sm font-medium text-gray-500">Blood Group</Label>
                              <p className="font-semibold">{currentChild.bloodGroup}</p>
                            </div>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-500">Address</Label>
                            <p className="font-semibold">{currentChild.address}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-500">Medical Information</Label>
                            <p className="font-semibold">{currentChild.medicalInfo}</p>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <Phone className="h-5 w-5" />
                            <span>Contact Information</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <Label className="text-sm font-medium text-gray-500">Parent Contact</Label>
                            <p className="font-semibold">{currentChild.parentContact}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-500">Emergency Contact</Label>
                            <p className="font-semibold">{currentChild.emergencyContact}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <Activity className="h-5 w-5" />
                            <span>Extracurricular Activities</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {currentChild.activities.map((activity, index) => (
                              <div key={index} className="p-3 border rounded-lg">
                                <p className="font-medium">{activity.name}</p>
                                <p className="text-sm text-gray-500">Role: {activity.role}</p>
                                <p className="text-sm text-gray-500">Schedule: {activity.schedule}</p>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <Award className="h-5 w-5" />
                            <span>Achievements</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {currentChild.achievements.map((achievement, index) => (
                              <div key={index} className="p-3 border rounded-lg">
                                <p className="font-medium">{achievement.title}</p>
                                <p className="text-sm text-gray-500">{achievement.description}</p>
                                <p className="text-xs text-gray-400">{achievement.date}</p>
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
                          <p className="text-2xl font-bold text-green-600">{currentChild.attendance.present}</p>
                          <p className="text-sm text-gray-500">Present Days</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <p className="text-2xl font-bold text-red-600">{currentChild.attendance.absent}</p>
                          <p className="text-sm text-gray-500">Absent Days</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <p className="text-2xl font-bold text-yellow-600">{currentChild.attendance.late}</p>
                          <p className="text-sm text-gray-500">Late Days</p>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4 text-center">
                          <p className="text-2xl font-bold text-blue-600">{currentChild.attendance.total}</p>
                          <p className="text-sm text-gray-500">Total Days</p>
                        </CardContent>
                      </Card>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle>Attendance Calendar</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-center py-8 text-gray-500">
                          <Calendar className="h-12 w-12 mx-auto mb-4" />
                          <p>Attendance calendar view would be displayed here</p>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="bus" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                          <Bus className="h-5 w-5" />
                          <span>Bus Information</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label className="text-sm font-medium text-gray-500">Bus Number</Label>
                            <p className="text-lg font-semibold">{currentChild.busInfo.number}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-500">Driver Name</Label>
                            <p className="text-lg font-semibold">{currentChild.busInfo.driver}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-500">Route</Label>
                            <p className="text-lg font-semibold">{currentChild.busInfo.route}</p>
                          </div>
                          <div>
                            <Label className="text-sm font-medium text-gray-500">ETA</Label>
                            <p className="text-lg font-semibold text-green-600">{currentChild.busInfo.eta}</p>
                          </div>
                        </div>

                        <div className="pt-4">
                          <Button onClick={handleTrackBus} className="w-full">
                            <MapPin className="h-4 w-4 mr-2" />
                            Track Bus Live Location
                          </Button>
                        </div>

                        {showBusMap && (
                          <Card className="mt-4">
                            <CardHeader>
                              <CardTitle className="flex items-center justify-between">
                                <span>Live Bus Location</span>
                                <Button variant="ghost" size="sm" onClick={() => setShowBusMap(false)}>
                                  <X className="h-4 w-4" />
                                </Button>
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="bg-gray-100 rounded-lg p-8 text-center min-h-[400px] flex flex-col justify-center">
                                <MapPin className="h-20 w-20 text-blue-600 mx-auto mb-4" />
                                <h3 className="font-semibold text-xl mb-2">Bus {currentChild.busInfo.number}</h3>
                                <p className="text-gray-600 mb-2">Current Location:</p>
                                <p className="font-medium text-lg">{currentChild.busInfo.currentLocation.address}</p>
                                <p className="text-sm text-gray-500 mt-2">
                                  Coordinates: {currentChild.busInfo.currentLocation.lat},{" "}
                                  {currentChild.busInfo.currentLocation.lng}
                                </p>
                                <div className="mt-6 grid grid-cols-2 gap-4">
                                  <div className="p-4 bg-green-50 rounded-lg">
                                    <p className="text-green-800 font-medium">ETA to School</p>
                                    <p className="text-green-600 text-xl font-bold">{currentChild.busInfo.eta}</p>
                                  </div>
                                  <div className="p-4 bg-blue-50 rounded-lg">
                                    <p className="text-blue-800 font-medium">Speed</p>
                                    <p className="text-blue-600 text-lg">35 mph</p>
                                  </div>
                                </div>
                                <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
                                  <p className="text-yellow-800 font-medium">Route Progress</p>
                                  <div className="w-full bg-yellow-200 rounded-full h-2 mt-2">
                                    <div className="bg-yellow-600 h-2 rounded-full" style={{ width: "65%" }}></div>
                                  </div>
                                  <p className="text-yellow-600 text-sm mt-1">65% Complete</p>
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
                            </CardContent>
                          </Card>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="grades" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle>Academic Performance</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {currentChild.recentGrades.map((grade, index) => (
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

                  <TabsContent value="messages" className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                          <MessageSquare className="h-5 w-5" />
                          <span>Messages</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {/* Show sent messages first */}
                          {sentMessages.map((message) => (
                            <div key={message.id} className="border rounded-lg p-4 bg-blue-50">
                              <div className="flex items-center justify-between mb-2">
                                <p className="font-medium text-blue-800">✓ Sent to {message.recipient}</p>
                                <p className="text-sm text-blue-600">{new Date(message.timestamp).toLocaleString()}</p>
                              </div>
                              <p className="text-sm font-medium mb-1">Subject: {message.subject}</p>
                              <p className="text-sm text-gray-600">{message.message}</p>
                            </div>
                          ))}

                          {/* Existing received messages */}
                          <div className="border rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <p className="font-medium">Math Teacher - Ms. Smith</p>
                              <p className="text-sm text-gray-500">2 hours ago</p>
                            </div>
                            <p className="text-sm text-gray-600">
                              {currentChild.name} is doing excellent work in mathematics. Keep up the good work!
                            </p>
                          </div>

                          <div className="border rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <p className="font-medium">Class Teacher - Mr. Johnson</p>
                              <p className="text-sm text-gray-500">1 day ago</p>
                            </div>
                            <p className="text-sm text-gray-600">
                              Parent-teacher meeting scheduled for next week. Please confirm your availability.
                            </p>
                          </div>

                          <div className="flex space-x-2">
                            <Dialog open={isMessageDialogOpen} onOpenChange={setIsMessageDialogOpen}>
                              <DialogTrigger asChild>
                                <Button onClick={handleSendMessage} className="flex-1">
                                  <Send className="h-4 w-4 mr-2" />
                                  Send New Message
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-md">
                                <DialogHeader>
                                  <DialogTitle>Send Message</DialogTitle>
                                  <DialogDescription>
                                    Send a message to teachers or school administration
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div>
                                    <Label htmlFor="recipient">Send To</Label>
                                    <Select
                                      value={messageForm.recipient}
                                      onValueChange={(value) => handleMessageInputChange("recipient", value)}
                                    >
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select recipient" />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="Math Teacher - Ms. Smith">
                                          Math Teacher - Ms. Smith
                                        </SelectItem>
                                        <SelectItem value="Class Teacher - Mr. Johnson">
                                          Class Teacher - Mr. Johnson
                                        </SelectItem>
                                        <SelectItem value="Science Teacher - Mr. Davis">
                                          Science Teacher - Mr. Davis
                                        </SelectItem>
                                        <SelectItem value="English Teacher - Mrs. Wilson">
                                          English Teacher - Mrs. Wilson
                                        </SelectItem>
                                        <SelectItem value="Principal">Principal</SelectItem>
                                        <SelectItem value="School Administration">School Administration</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div>
                                    <Label htmlFor="subject">Subject</Label>
                                    <Input
                                      id="subject"
                                      placeholder="Enter message subject"
                                      value={messageForm.subject}
                                      onChange={(e) => handleMessageInputChange("subject", e.target.value)}
                                    />
                                  </div>
                                  <div>
                                    <Label htmlFor="message">Message</Label>
                                    <Textarea
                                      id="message"
                                      placeholder="Type your message here..."
                                      className="min-h-[100px]"
                                      value={messageForm.message}
                                      onChange={(e) => handleMessageInputChange("message", e.target.value)}
                                    />
                                  </div>
                                  <Button className="w-full" onClick={handleSendNewMessage}>
                                    <Send className="h-4 w-4 mr-2" />
                                    Send Message
                                  </Button>
                                </div>
                              </DialogContent>
                            </Dialog>

                            <Button onClick={handleOpenChatbot} variant="outline" className="flex-1 bg-transparent">
                              <Bot className="h-4 w-4 mr-2" />
                              Chat with AI Assistant
                            </Button>
                          </div>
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

      {/* Chatbot Dialog */}
      <Dialog open={isChatbotOpen} onOpenChange={setIsChatbotOpen}>
        <DialogContent className="max-w-md h-[600px] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Bot className="h-5 w-5 text-blue-600" />
              <span>AI Teaching Assistant</span>
            </DialogTitle>
            <DialogDescription>
              Ask me anything about your child's education, school policies, or academic progress!
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="flex-1 pr-4">
            <div className="space-y-4">
              {chatMessages.map((message) => (
                <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.sender === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    <p className="text-sm">{message.message}</p>
                    <p className={`text-xs mt-1 ${message.sender === "user" ? "text-blue-100" : "text-gray-500"}`}>
                      {new Date(message.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
          </ScrollArea>

          <div className="flex space-x-2 pt-4 border-t">
            <Input
              placeholder="Type your message..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendChatMessage()}
              className="flex-1"
            />
            <Button onClick={handleSendChatMessage} size="sm">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
