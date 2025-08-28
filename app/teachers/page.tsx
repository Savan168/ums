"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Plus, Search, Eye, Edit, Trash2, Mail, Phone } from "lucide-react"

export default function TeachersPage() {
  const [currentUser] = useState({
    name: "Dr. Sarah Johnson",
    role: "Admin",
    avatar: "/placeholder.svg?height=40&width=40",
  })

  const [teachers] = useState([
    {
      id: "TCH001",
      name: "Dr. Robert Wilson",
      email: "robert.wilson@university.edu",
      phone: "+1 (555) 123-4567",
      department: "Computer Science",
      specialization: "Machine Learning",
      experience: "12 years",
      status: "Active",
      courses: ["CS 101", "CS 301", "CS 401"],
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: "TCH002",
      name: "Dr. Maria Garcia",
      email: "maria.garcia@university.edu",
      phone: "+1 (555) 234-5678",
      department: "Mathematics",
      specialization: "Applied Mathematics",
      experience: "8 years",
      status: "Active",
      courses: ["MATH 201", "MATH 301"],
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: "TCH003",
      name: "Dr. James Anderson",
      email: "james.anderson@university.edu",
      phone: "+1 (555) 345-6789",
      department: "Physics",
      specialization: "Quantum Physics",
      experience: "15 years",
      status: "Active",
      courses: ["PHYS 101", "PHYS 201", "PHYS 401"],
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: "TCH004",
      name: "Dr. Lisa Chen",
      email: "lisa.chen@university.edu",
      phone: "+1 (555) 456-7890",
      department: "Chemistry",
      specialization: "Organic Chemistry",
      experience: "10 years",
      status: "On Leave",
      courses: ["CHEM 101", "CHEM 301"],
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const filteredTeachers = teachers.filter(
    (teacher) =>
      teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.specialization.toLowerCase().includes(searchTerm.toLowerCase()),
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
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Teachers</h1>
                <p className="text-gray-600">Manage faculty and teaching staff</p>
              </div>

              <Button className="flex items-center gap-2" onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="h-4 w-4" />
                Add Teacher
              </Button>
            </div>

            {/* Search */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by name, email, department, or specialization..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Teachers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {filteredTeachers.map((teacher) => (
                <Card key={teacher.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={teacher.avatar || "/placeholder.svg"} alt={teacher.name} />
                          <AvatarFallback>
                            {teacher.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-gray-900">{teacher.name}</h3>
                          <p className="text-sm text-gray-600">{teacher.department}</p>
                        </div>
                      </div>
                      <Badge variant={teacher.status === "Active" ? "default" : "secondary"}>{teacher.status}</Badge>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail className="h-4 w-4" />
                        {teacher.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="h-4 w-4" />
                        {teacher.phone}
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-900 mb-1">Specialization</p>
                      <p className="text-sm text-gray-600">{teacher.specialization}</p>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-900 mb-1">Experience</p>
                      <p className="text-sm text-gray-600">{teacher.experience}</p>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-900 mb-2">Courses</p>
                      <div className="flex flex-wrap gap-1">
                        {teacher.courses.map((course, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" onClick={() => alert(`Viewing profile for ${teacher.name}`)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => alert(`Editing ${teacher.name}`)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => {
                          if (confirm(`Are you sure you want to remove ${teacher.name}?`)) {
                            alert(`${teacher.name} removed successfully!`)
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

            {/* Teachers Table */}
            <Card>
              <CardHeader>
                <CardTitle>Faculty Directory</CardTitle>
                <CardDescription>Complete list of teaching staff</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Teacher</TableHead>
                      <TableHead>ID</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Specialization</TableHead>
                      <TableHead>Experience</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTeachers.map((teacher) => (
                      <TableRow key={teacher.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={teacher.avatar || "/placeholder.svg"} alt={teacher.name} />
                              <AvatarFallback>
                                {teacher.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{teacher.name}</p>
                              <p className="text-sm text-gray-500">{teacher.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono">{teacher.id}</TableCell>
                        <TableCell>{teacher.department}</TableCell>
                        <TableCell>{teacher.specialization}</TableCell>
                        <TableCell>{teacher.experience}</TableCell>
                        <TableCell>
                          <Badge variant={teacher.status === "Active" ? "default" : "secondary"}>
                            {teacher.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => alert(`Viewing profile for ${teacher.name}`)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => alert(`Editing ${teacher.name}`)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-700"
                              onClick={() => {
                                if (confirm(`Are you sure you want to remove ${teacher.name}?`)) {
                                  alert(`${teacher.name} removed successfully!`)
                                }
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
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
