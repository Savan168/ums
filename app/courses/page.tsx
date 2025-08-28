"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Plus, Search, BookOpen, Users, Clock, Calendar, Edit, Trash2 } from "lucide-react"

export default function CoursesPage() {
  const [currentUser] = useState({
    name: "Dr. Sarah Johnson",
    role: "Admin",
    avatar: "/placeholder.svg?height=40&width=40",
  })

  const [courses] = useState([
    {
      id: "CS101",
      name: "Introduction to Computer Science",
      description: "Fundamental concepts of computer science and programming",
      department: "Computer Science",
      credits: 3,
      semester: "Fall 2024",
      instructor: "Dr. Robert Wilson",
      instructorAvatar: "/placeholder.svg?height=40&width=40",
      enrolled: 45,
      capacity: 50,
      schedule: "MWF 10:00-11:00 AM",
      room: "CS Building 101",
      status: "Active",
    },
    {
      id: "MATH201",
      name: "Calculus II",
      description: "Advanced calculus including integration techniques and series",
      department: "Mathematics",
      credits: 4,
      semester: "Fall 2024",
      instructor: "Dr. Maria Garcia",
      instructorAvatar: "/placeholder.svg?height=40&width=40",
      enrolled: 38,
      capacity: 40,
      schedule: "TTh 2:00-3:30 PM",
      room: "Math Building 205",
      status: "Active",
    },
    {
      id: "PHYS101",
      name: "General Physics I",
      description: "Mechanics, waves, and thermodynamics",
      department: "Physics",
      credits: 4,
      semester: "Fall 2024",
      instructor: "Dr. James Anderson",
      instructorAvatar: "/placeholder.svg?height=40&width=40",
      enrolled: 32,
      capacity: 35,
      schedule: "MWF 1:00-2:00 PM",
      room: "Physics Lab 110",
      status: "Active",
    },
    {
      id: "CHEM101",
      name: "General Chemistry",
      description: "Basic principles of chemistry and laboratory techniques",
      department: "Chemistry",
      credits: 4,
      semester: "Fall 2024",
      instructor: "Dr. Lisa Chen",
      instructorAvatar: "/placeholder.svg?height=40&width=40",
      enrolled: 28,
      capacity: 30,
      schedule: "TTh 9:00-10:30 AM",
      room: "Chemistry Lab 201",
      status: "Inactive",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")

  const filteredCourses = courses.filter(
    (course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={currentUser} />

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Courses</h1>
                <p className="text-gray-600">Manage course catalog and schedules</p>
              </div>

              <Button className="flex items-center gap-2" onClick={() => alert("Opening course creation form...")}>
                <Plus className="h-4 w-4" />
                Add Course
              </Button>
            </div>

            {/* Search */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by course name, ID, department, or instructor..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Course Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Total Courses</p>
                      <p className="text-3xl font-bold text-gray-900">{courses.length}</p>
                    </div>
                    <BookOpen className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Active Courses</p>
                      <p className="text-3xl font-bold text-gray-900">
                        {courses.filter((c) => c.status === "Active").length}
                      </p>
                    </div>
                    <Calendar className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Total Enrolled</p>
                      <p className="text-3xl font-bold text-gray-900">
                        {courses.reduce((sum, course) => sum + course.enrolled, 0)}
                      </p>
                    </div>
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Avg. Enrollment</p>
                      <p className="text-3xl font-bold text-gray-900">
                        {Math.round(courses.reduce((sum, course) => sum + course.enrolled, 0) / courses.length)}
                      </p>
                    </div>
                    <Clock className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredCourses.map((course) => (
                <Card key={course.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{course.name}</CardTitle>
                        <CardDescription className="mt-1">
                          {course.id} • {course.department} • {course.credits} Credits
                        </CardDescription>
                      </div>
                      <Badge variant={course.status === "Active" ? "default" : "secondary"}>{course.status}</Badge>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4">{course.description}</p>

                    <div className="space-y-3">
                      {/* Instructor */}
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={course.instructorAvatar || "/placeholder.svg"} alt={course.instructor} />
                          <AvatarFallback>
                            {course.instructor
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{course.instructor}</p>
                          <p className="text-xs text-gray-500">Instructor</p>
                        </div>
                      </div>

                      {/* Schedule */}
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="h-4 w-4" />
                        {course.schedule}
                      </div>

                      {/* Room */}
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <BookOpen className="h-4 w-4" />
                        {course.room}
                      </div>

                      {/* Enrollment */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Users className="h-4 w-4" />
                          {course.enrolled}/{course.capacity} students
                        </div>
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${(course.enrolled / course.capacity) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 mt-4 pt-4 border-t">
                      <Button variant="ghost" size="sm" onClick={() => alert(`Editing course: ${course.name}`)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete ${course.name}?`)) {
                            alert(`Course ${course.name} deleted successfully!`)
                          }
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
