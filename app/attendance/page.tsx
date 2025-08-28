"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Calendar, Search, UserCheck, UserX, Clock, TrendingUp } from "lucide-react"

export default function AttendancePage() {
  const [currentUser] = useState({
    name: "Dr. Sarah Johnson",
    role: "Admin",
    avatar: "/placeholder.svg?height=40&width=40",
  })

  const [attendanceRecords] = useState([
    {
      id: 1,
      studentId: "STU001",
      studentName: "John Smith",
      studentAvatar: "/placeholder.svg?height=40&width=40",
      courseId: "CS101",
      courseName: "Introduction to Computer Science",
      date: "2024-01-15",
      status: "Present",
      timeIn: "10:00 AM",
      totalClasses: 20,
      attended: 18,
      percentage: 90,
    },
    {
      id: 2,
      studentId: "STU002",
      studentName: "Emily Johnson",
      studentAvatar: "/placeholder.svg?height=40&width=40",
      courseId: "MATH201",
      courseName: "Calculus II",
      date: "2024-01-15",
      status: "Present",
      timeIn: "2:00 PM",
      totalClasses: 18,
      attended: 17,
      percentage: 94,
    },
    {
      id: 3,
      studentId: "STU003",
      studentName: "Michael Brown",
      studentAvatar: "/placeholder.svg?height=40&width=40",
      courseId: "PHYS101",
      courseName: "General Physics I",
      date: "2024-01-15",
      status: "Absent",
      timeIn: "-",
      totalClasses: 22,
      attended: 16,
      percentage: 73,
    },
    {
      id: 4,
      studentId: "STU004",
      studentName: "Sarah Davis",
      studentAvatar: "/placeholder.svg?height=40&width=40",
      courseId: "CHEM101",
      courseName: "General Chemistry",
      date: "2024-01-15",
      status: "Late",
      timeIn: "9:15 AM",
      totalClasses: 19,
      attended: 18,
      percentage: 95,
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [filterCourse, setFilterCourse] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredRecords = attendanceRecords.filter((record) => {
    const matchesSearch =
      record.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.courseName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCourse = filterCourse === "all" || record.courseId === filterCourse
    const matchesStatus = filterStatus === "all" || record.status === filterStatus
    return matchesSearch && matchesCourse && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Present":
        return "bg-green-100 text-green-800"
      case "Absent":
        return "bg-red-100 text-red-800"
      case "Late":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600"
    if (percentage >= 75) return "text-yellow-600"
    return "text-red-600"
  }

  const totalPresent = attendanceRecords.filter((r) => r.status === "Present").length
  const totalAbsent = attendanceRecords.filter((r) => r.status === "Absent").length
  const totalLate = attendanceRecords.filter((r) => r.status === "Late").length
  const overallAttendance = Math.round(
    attendanceRecords.reduce((sum, record) => sum + record.percentage, 0) / attendanceRecords.length,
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
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Attendance</h1>
                <p className="text-gray-600">Track and manage student attendance</p>
              </div>

              <Button
                className="flex items-center gap-2"
                onClick={() => alert("Opening attendance marking interface...")}
              >
                <UserCheck className="h-4 w-4" />
                Mark Attendance
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Overall Rate</p>
                      <p className="text-3xl font-bold text-gray-900">{overallAttendance}%</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Present Today</p>
                      <p className="text-3xl font-bold text-gray-900">{totalPresent}</p>
                    </div>
                    <UserCheck className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Absent Today</p>
                      <p className="text-3xl font-bold text-gray-900">{totalAbsent}</p>
                    </div>
                    <UserX className="h-8 w-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Late Today</p>
                      <p className="text-3xl font-bold text-gray-900">{totalLate}</p>
                    </div>
                    <Clock className="h-8 w-8 text-yellow-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Filters */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search by student name, ID, or course..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Select value={filterCourse} onValueChange={setFilterCourse}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="All Courses" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Courses</SelectItem>
                        <SelectItem value="CS101">CS101</SelectItem>
                        <SelectItem value="MATH201">MATH201</SelectItem>
                        <SelectItem value="PHYS101">PHYS101</SelectItem>
                        <SelectItem value="CHEM101">CHEM101</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="All Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="Present">Present</SelectItem>
                        <SelectItem value="Absent">Absent</SelectItem>
                        <SelectItem value="Late">Late</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Attendance Table */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Attendance Records - January 15, 2024
                </CardTitle>
                <CardDescription>{filteredRecords.length} records found</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Time In</TableHead>
                      <TableHead>Classes Attended</TableHead>
                      <TableHead>Attendance Rate</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRecords.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={record.studentAvatar || "/placeholder.svg"} alt={record.studentName} />
                              <AvatarFallback>
                                {record.studentName
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{record.studentName}</p>
                              <p className="text-sm text-gray-500">{record.studentId}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{record.courseId}</p>
                            <p className="text-sm text-gray-500">{record.courseName}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(record.status)}>{record.status}</Badge>
                        </TableCell>
                        <TableCell>{record.timeIn}</TableCell>
                        <TableCell>
                          {record.attended}/{record.totalClasses}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className={`font-medium ${getAttendanceColor(record.percentage)}`}>
                              {record.percentage}%
                            </span>
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${
                                  record.percentage >= 90
                                    ? "bg-green-500"
                                    : record.percentage >= 75
                                      ? "bg-yellow-500"
                                      : "bg-red-500"
                                }`}
                                style={{ width: `${record.percentage}%` }}
                              />
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
