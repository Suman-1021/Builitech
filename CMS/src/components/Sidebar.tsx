"use client"

import { Users, Briefcase, Code2, LogOut, ChevronLeft, ChevronRight, Home, Info, Settings, MessageSquare, Phone } from "lucide-react"
import { useState } from "react"

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: any) => void
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  
  const menuItems = [
    { id: "hero", label: "Hero Section", icon: Home },
    { id: "about", label: "About Us", icon: Info },
    { id: "services", label: "Services", icon: Settings },
    { id: "projects", label: "Projects", icon: Code2 },
    { id: "team", label: "Team Members", icon: Users },
    { id: "testimonials", label: "Testimonials", icon: MessageSquare },
    { id: "jobs", label: "Job Openings", icon: Briefcase },
    { id: "contact", label: "Contact Info", icon: Phone },
  ]

  return (
    <aside 
      className={`${
        isCollapsed ? "w-20" : "w-64"
      } bg-gradient-to-b from-purple-700 to-purple-900 text-white shadow-2xl flex flex-col relative transition-all duration-300`}
    >
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-6 w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center shadow-lg hover:bg-amber-500 transition-colors"
      >
        {isCollapsed ? (
          <ChevronRight size={14} className="text-purple-900" />
        ) : (
          <ChevronLeft size={14} className="text-purple-900" />
        )}
      </button>

      <div className={`${isCollapsed ? "py-6 px-4" : "p-6"} border-b border-purple-600`}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-300 to-amber-500 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
            <Code2 size={24} className="text-purple-900" />
          </div>
          {!isCollapsed && (
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-300 to-amber-400 bg-clip-text text-transparent">
                IT CMS
              </h1>
              <p className="text-xs text-purple-300">Content Manager</p>
            </div>
          )}
        </div>
      </div>

      <nav className={`flex-1 ${isCollapsed ? "p-2" : "p-4"} space-y-2`}>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center ${isCollapsed ? "justify-center" : "gap-3 px-4"} py-3 rounded-lg transition-all duration-200 ${
              activeTab === item.id
                ? "bg-gradient-to-r from-amber-400 to-amber-500 text-purple-900 font-semibold shadow-lg"
                : "text-purple-100 hover:bg-purple-600 hover:text-white"
            }`}
            title={isCollapsed ? item.label : undefined}
          >
            <item.icon size={20} />
            {!isCollapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className={`${isCollapsed ? "p-2" : "p-4"} border-t border-purple-600`}>
        <button 
          className={`w-full flex items-center ${isCollapsed ? "justify-center" : "gap-3 px-4"} py-3 rounded-lg text-purple-100 hover:bg-purple-600 transition-all duration-200`}
          title={isCollapsed ? "Logout" : undefined}
        >
          <LogOut size={20} />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}
