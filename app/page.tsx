"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, GraduationCap, BookOpen, Calendar, TrendingUp, UserCheck, FileText } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"

export default function Dashboard() {
  const [currentUser] = useState({
    name: "Dr. Sarah Johnson",
    role: "Admin",
    avatar: "/placeholder.svg?height=40&width=40",
  })

  const stats = [
    {
      title: "Total Students",
      value: "2,847",
      change: "+12%",
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Active Teachers",
      value: "156",
      change: "+3%",
      icon: GraduationCap,
      color: "text-green-600",
    },
    {
      title: "Courses",
      value: "89",
      change: "+5%",
      icon: BookOpen,
      color: "text-purple-600",
    },
    {
      title: "Attendance Rate",
      value: "94.2%",
      change: "+2.1%",
      icon: UserCheck,
      color: "text-orange-600",
    },
  ]

  const recentActivities = [
    { action: "New student enrolled", details: "John Smith - Computer Science", time: "2 hours ago" },
    { action: "Grade submitted", details: "Mathematics 101 - Final Exam", time: "4 hours ago" },
    { action: "Attendance recorded", details: "Physics Lab - Section A", time: "6 hours ago" },
    { action: "Course updated", details: "Database Systems - Syllabus", time: "1 day ago" },
  ]

  const upcomingEvents = [
    { title: "Semester Registration", date: "Feb 15, 2024", type: "deadline" },
    { title: "Faculty Meeting", date: "Feb 18, 2024", type: "meeting" },
    { title: "Midterm Exams", date: "Mar 1-8, 2024", type: "exam" },
    { title: "Spring Break", date: "Mar 15-22, 2024", type: "holiday" },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={currentUser} />

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {currentUser.name}</h1>
              <p className="text-gray-600">{"Here's what's happening at the university today."}</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                        <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-sm text-green-600 font-medium">{stat.change} from last month</p>
                      </div>
                      <div className={`p-3 rounded-full bg-gray-100 ${stat.color}`}>
                        <stat.icon className="h-6 w-6" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Recent Activities
                  </CardTitle>
                  <CardDescription>Latest updates from across the university</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                          <p className="text-sm text-gray-600">{activity.details}</p>
                          <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Upcoming Events */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Upcoming Events
                  </CardTitle>
                  <CardDescription>Important dates and deadlines</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingEvents.map((event, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{event.title}</p>
                          <p className="text-sm text-gray-600">{event.date}</p>
                        </div>
                        <Badge
                          variant={
                            event.type === "deadline"
                              ? "destructive"
                              : event.type === "exam"
                                ? "default"
                                : event.type === "meeting"
                                  ? "secondary"
                                  : "outline"
                          }
                        >
                          {event.type}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks and shortcuts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button
                    variant="outline"
                    className="h-20 flex-col gap-2 bg-transparent"
                    onClick={() => (window.location.href = "/students?action=add")}
                  >
                    <Users className="h-6 w-6" />
                    Add Student
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex-col gap-2 bg-transparent"
                    onClick={() => (window.location.href = "/teachers?action=add")}
                  >
                    <GraduationCap className="h-6 w-6" />
                    Add Teacher
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex-col gap-2 bg-transparent"
                    onClick={() => (window.location.href = "/courses?action=add")}
                  >
                    <BookOpen className="h-6 w-6" />
                    Create Course
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex-col gap-2 bg-transparent"
                    onClick={() => (window.location.href = "/reports?type=generate")}
                  >
                    <FileText className="h-6 w-6" />
                    Generate Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
