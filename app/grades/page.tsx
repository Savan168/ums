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
import { Plus, Search, FileText, TrendingUp, Award, AlertCircle } from "lucide-react"

export default function GradesPage() {
  const [currentUser] = useState({
    name: "Dr. Sarah Johnson",
    role: "Admin",
    avatar: "/placeholder.svg?height=40&width=40",
  })

  const [grades] = useState([
    {
      id: 1,
      studentId: "STU001",
      studentName: "John Smith",
      studentAvatar: "/placeholder.svg?height=40&width=40",
      courseId: "CS101",
      courseName: "Introduction to Computer Science",
      instructor: "Dr. Robert Wilson",
      midterm: 85,
      final: 92,
      assignments: 88,
      total: 89,
      grade: "A-",
      gpa: 3.7,
      semester: "Fall 2024",
    },
    {
      id: 2,
      studentId: "STU002",
      studentName: "Emily Johnson",
      studentAvatar: "/placeholder.svg?height=40&width=40",
      courseId: "MATH201",
      courseName: "Calculus II",
      instructor: "Dr. Maria Garcia",
      midterm: 92,
      final: 95,
      assignments: 90,
      total: 93,
      grade: "A",
      gpa: 4.0,
      semester: "Fall 2024",
    },
    {
      id: 3,
      studentId: "STU003",
      studentName: "Michael Brown",
      studentAvatar: "/placeholder.svg?height=40&width=40",
      courseId: "PHYS101",
      courseName: "General Physics I",
      instructor: "Dr. James Anderson",
      midterm: 78,
      final: 82,
      assignments: 85,
      total: 81,
      grade: "B-",
      gpa: 2.7,
      semester: "Fall 2024",
    },
    {
      id: 4,
      studentId: "STU004",
      studentName: "Sarah Davis",
      studentAvatar: "/placeholder.svg?height=40&width=40",
      courseId: "CHEM101",
      courseName: "General Chemistry",
      instructor: "Dr. Lisa Chen",
      midterm: 88,
      final: 86,
      assignments: 92,
      total: 88,
      grade: "B+",
      gpa: 3.3,
      semester: "Fall 2024",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [filterCourse, setFilterCourse] = useState("all")
  const [filterGrade, setFilterGrade] = useState("all")

  const filteredGrades = grades.filter((grade) => {
    const matchesSearch =
      grade.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      grade.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      grade.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      grade.courseId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCourse = filterCourse === "all" || grade.courseId === filterCourse
    const matchesGrade = filterGrade === "all" || grade.grade === filterGrade
    return matchesSearch && matchesCourse && matchesGrade
  })

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A":
      case "A-":
        return "bg-green-100 text-green-800"
      case "B+":
      case "B":
      case "B-":
        return "bg-blue-100 text-blue-800"
      case "C+":
      case "C":
      case "C-":
        return "bg-yellow-100 text-yellow-800"
      case "D+":
      case "D":
      case "D-":
        return "bg-orange-100 text-orange-800"
      case "F":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const averageGPA = grades.reduce((sum, grade) => sum + grade.gpa, 0) / grades.length
  const highPerformers = grades.filter((grade) => grade.gpa >= 3.5).length
  const lowPerformers = grades.filter((grade) => grade.gpa < 2.0).length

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
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Grades</h1>
                <p className="text-gray-600">Manage student grades and academic performance</p>
              </div>

              <Button className="flex items-center gap-2" onClick={() => alert("Opening grade entry form...")}>
                <Plus className="h-4 w-4" />
                Add Grade
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Average GPA</p>
                      <p className="text-3xl font-bold text-gray-900">{averageGPA.toFixed(2)}</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">High Performers</p>
                      <p className="text-3xl font-bold text-gray-900">{highPerformers}</p>
                      <p className="text-xs text-green-600">GPA ≥ 3.5</p>
                    </div>
                    <Award className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">At Risk</p>
                      <p className="text-3xl font-bold text-gray-900">{lowPerformers}</p>
                      <p className="text-xs text-red-600">GPA {"<"} 2.0</p>
                    </div>
                    <AlertCircle className="h-8 w-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">Total Records</p>
                      <p className="text-3xl font-bold text-gray-900">{grades.length}</p>
                    </div>
                    <FileText className="h-8 w-8 text-purple-600" />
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

                    <Select value={filterGrade} onValueChange={setFilterGrade}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="All Grades" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Grades</SelectItem>
                        <SelectItem value="A">A</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B">B</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="C+">C+</SelectItem>
                        <SelectItem value="C">C</SelectItem>
                        <SelectItem value="C-">C-</SelectItem>
                        <SelectItem value="D">D</SelectItem>
                        <SelectItem value="F">F</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Grades Table */}
            <Card>
              <CardHeader>
                <CardTitle>Grade Records</CardTitle>
                <CardDescription>{filteredGrades.length} records found</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead>Midterm</TableHead>
                      <TableHead>Final</TableHead>
                      <TableHead>Assignments</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Grade</TableHead>
                      <TableHead>GPA</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredGrades.map((grade) => (
                      <TableRow key={grade.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={grade.studentAvatar || "/placeholder.svg"} alt={grade.studentName} />
                              <AvatarFallback>
                                {grade.studentName
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{grade.studentName}</p>
                              <p className="text-sm text-gray-500">{grade.studentId}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{grade.courseId}</p>
                            <p className="text-sm text-gray-500">{grade.courseName}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{grade.midterm}%</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{grade.final}%</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{grade.assignments}%</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{grade.total}%</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getGradeColor(grade.grade)}>{grade.grade}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={grade.gpa >= 3.5 ? "default" : grade.gpa >= 2.0 ? "secondary" : "destructive"}
                          >
                            {grade.gpa}
                          </Badge>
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
