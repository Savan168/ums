"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Clock, AlertCircle, User, Calendar } from "lucide-react"

interface WorkflowStep {
  id: string
  title: string
  description: string
  status: "pending" | "in-progress" | "completed" | "blocked"
  assignee?: string
  dueDate?: string
  dependencies?: string[]
}

interface Workflow {
  id: string
  title: string
  description: string
  steps: WorkflowStep[]
  progress: number
  status: "active" | "completed" | "paused"
}

export function WorkflowManager() {
  const [workflows] = useState<Workflow[]>([
    {
      id: "student-enrollment",
      title: "Student Enrollment Process",
      description: "Complete workflow for new student registration",
      progress: 60,
      status: "active",
      steps: [
        {
          id: "application",
          title: "Submit Application",
          description: "Student submits enrollment application",
          status: "completed",
          assignee: "System",
          dueDate: "2024-01-15",
        },
        {
          id: "review",
          title: "Application Review",
          description: "Admissions office reviews application",
          status: "completed",
          assignee: "Dr. Sarah Johnson",
          dueDate: "2024-01-18",
        },
        {
          id: "approval",
          title: "Approval Process",
          description: "Department head approves enrollment",
          status: "in-progress",
          assignee: "Dr. Robert Wilson",
          dueDate: "2024-01-20",
        },
        {
          id: "payment",
          title: "Fee Payment",
          description: "Student completes fee payment",
          status: "pending",
          dueDate: "2024-01-25",
          dependencies: ["approval"],
        },
        {
          id: "registration",
          title: "Course Registration",
          description: "Student registers for courses",
          status: "pending",
          dueDate: "2024-01-30",
          dependencies: ["payment"],
        },
      ],
    },
    {
      id: "grade-submission",
      title: "Grade Submission Workflow",
      description: "Process for teachers to submit final grades",
      progress: 80,
      status: "active",
      steps: [
        {
          id: "grade-entry",
          title: "Enter Grades",
          description: "Teacher enters student grades",
          status: "completed",
          assignee: "Dr. Maria Garcia",
          dueDate: "2024-01-10",
        },
        {
          id: "verification",
          title: "Grade Verification",
          description: "Department verifies grade accuracy",
          status: "completed",
          assignee: "Academic Office",
          dueDate: "2024-01-12",
        },
        {
          id: "approval",
          title: "Final Approval",
          description: "Dean approves final grades",
          status: "in-progress",
          assignee: "Dean Office",
          dueDate: "2024-01-15",
        },
        {
          id: "publication",
          title: "Publish Results",
          description: "Grades are published to students",
          status: "pending",
          dueDate: "2024-01-18",
          dependencies: ["approval"],
        },
      ],
    },
  ])

  const getStatusIcon = (status: WorkflowStep["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "in-progress":
        return <Clock className="h-4 w-4 text-blue-600" />
      case "blocked":
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusColor = (status: WorkflowStep["status"]) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "in-progress":
        return "bg-blue-100 text-blue-800"
      case "blocked":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Active Workflows</h2>
        <p className="text-gray-600">Track and manage ongoing processes</p>
      </div>

      {workflows.map((workflow) => (
        <Card key={workflow.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>{workflow.title}</CardTitle>
                <CardDescription>{workflow.description}</CardDescription>
              </div>
              <Badge variant={workflow.status === "active" ? "default" : "secondary"}>{workflow.status}</Badge>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Progress</span>
                <span className="text-sm text-gray-600">{workflow.progress}%</span>
              </div>
              <Progress value={workflow.progress} className="h-2" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {workflow.steps.map((step, index) => (
                <div key={step.id} className="flex items-start gap-4 p-4 rounded-lg border">
                  <div className="flex-shrink-0 mt-1">{getStatusIcon(step.status)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-sm font-medium text-gray-900">{step.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                        <div className="flex items-center gap-4 mt-2">
                          {step.assignee && (
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <User className="h-3 w-3" />
                              {step.assignee}
                            </div>
                          )}
                          {step.dueDate && (
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                              <Calendar className="h-3 w-3" />
                              {step.dueDate}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(step.status)}>{step.status.replace("-", " ")}</Badge>
                        {step.status === "in-progress" && (
                          <Button size="sm" variant="outline" onClick={() => alert(`Completing step: ${step.title}`)}>
                            Complete
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
