"use client"

import { useState } from "react"
import Sidebar from "./components/Sidebar"
import ProjectsManager from "./components/ProjectsManager"
import TeamManager from "./components/TeamManager"
import JobsManager from "./components/JobsManager"

type Tab = "projects" | "team" | "jobs"

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("projects")

  return (
    <div className="flex h-screen bg-white">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-auto bg-gray-50">
        {activeTab === "projects" && <ProjectsManager />}
        {activeTab === "team" && <TeamManager />}
        {activeTab === "jobs" && <JobsManager />}
      </main>
    </div>
  )
}
