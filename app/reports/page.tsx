"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import { FileText, Download, TrendingUp, Users, GraduationCap, BookOpen } from "lucide-react"

export default function ReportsPage() {
  const [currentUser] = useState({
    name: "Dr. Sarah Johnson",
    role: "Admin",
    avatar: "/placeholder.svg?height=40&width=40",
  })

  const [reportType, setReportType] = useState("overview")

  const enrollmentData = [
    { department: "Computer Science", students: 847, growth: 12 },
    { department: "Mathematics", students: 623, growth: 8 },
    { department: "Physics", students: 445, growth: -2 },
    { department: "Chemistry", students: 532, growth: 15 },
    { department: "Biology", students: 678, growth: 6 },
  ]

  const gradeDistribution = [
    { grade: "A", count: 342, percentage: 24 },
    { grade: "B", count: 456, percentage: 32 },
    { grade: "C", count: 398, percentage: 28 },
    { grade: "D", count: 156, percentage: 11 },
    { grade: "F", count: 73, percentage: 5 },
  ]

  const attendanceData = [
    { month: "Sep", rate: 94 },
    { month: "Oct", rate: 92 },
    { month: "Nov", rate: 89 },
    { month: "Dec", rate: 87 },
    { month: "Jan", rate: 91 },
  ]

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"]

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
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports</h1>
                <p className="text-gray-600">Analytics and insights for university management</p>
              </div>

              <div className="flex gap-3">
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="overview">Overview Report</SelectItem>
                    <SelectItem value="enrollment">Enrollment Report</SelectItem>
                    <SelectItem value="academic">Academic Performance</SelectItem>
                    <SelectItem value="attendance">Attendance Report</SelectItem>
                  </SelectContent>
                </Select>

                <Button className="flex items-center gap-2" onClick={() => alert("Generating PDF report...")}>
                  <Download className="h-4 w-4" />
                  Export PDF
                </Button>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Total Students</p>
                      <p className="text-3xl font-bold text-gray-900">3,125</p>
                      <p className="text-sm text-green-600">+8.2% from last year</p>
                    </div>
                    <Users className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Faculty Members</p>
                      <p className="text-3xl font-bold text-gray-900">187</p>
                      <p className="text-sm text-green-600">+5.1% from last year</p>
                    </div>
                    <GraduationCap className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Active Courses</p>
                      <p className="text-3xl font-bold text-gray-900">124</p>
                      <p className="text-sm text-green-600">+12.7% from last year</p>
                    </div>
                    <BookOpen className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Avg. GPA</p>
                      <p className="text-3xl font-bold text-gray-900">3.24</p>
                      <p className="text-sm text-green-600">+0.15 from last year</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Enrollment by Department */}
              <Card>
                <CardHeader>
                  <CardTitle>Enrollment by Department</CardTitle>
                  <CardDescription>Student distribution across departments</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={enrollmentData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="department" angle={-45} textAnchor="end" height={80} fontSize={12} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="students" fill="#3B82F6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Grade Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Grade Distribution</CardTitle>
                  <CardDescription>Overall grade distribution across all courses</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={gradeDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ grade, percentage }) => `${grade} (${percentage}%)`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="count"
                      >
                        {gradeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Attendance Trends */}
              <Card>
                <CardHeader>
                  <CardTitle>Attendance Trends</CardTitle>
                  <CardDescription>Monthly attendance rates</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={attendanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[80, 100]} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="rate"
                        stroke="#10B981"
                        strokeWidth={3}
                        dot={{ fill: "#10B981", strokeWidth: 2, r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Quick Reports */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Reports</CardTitle>
                  <CardDescription>Generate common reports instantly</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Button
                      variant="outline"
                      className="w-full justify-start bg-transparent"
                      onClick={() => alert("Generating Student Enrollment Report...")}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      Student Enrollment Report
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start bg-transparent"
                      onClick={() => alert("Generating Faculty Performance Report...")}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      Faculty Performance Report
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start bg-transparent"
                      onClick={() => alert("Generating Course Completion Report...")}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      Course Completion Report
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start bg-transparent"
                      onClick={() => alert("Generating Financial Summary Report...")}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      Financial Summary Report
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start bg-transparent"
                      onClick={() => alert("Generating Attendance Summary Report...")}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      Attendance Summary Report
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start bg-transparent"
                      onClick={() => alert("Generating Grade Distribution Report...")}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      Grade Distribution Report
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
