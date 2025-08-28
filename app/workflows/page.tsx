"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { WorkflowManager } from "@/components/workflow-manager"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function WorkflowsPage() {
  const [currentUser] = useState({
    name: "Dr. Sarah Johnson",
    role: "Admin",
    avatar: "/placeholder.svg?height=40&width=40",
  })

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={currentUser} />

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Workflows</h1>
                <p className="text-gray-600">Manage and track university processes</p>
              </div>

              <Button className="flex items-center gap-2" onClick={() => alert("Creating new workflow...")}>
                <Plus className="h-4 w-4" />
                New Workflow
              </Button>
            </div>

            <WorkflowManager />
          </div>
        </main>
      </div>
    </div>
  )
}
