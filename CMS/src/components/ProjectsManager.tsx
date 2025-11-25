"use client"

import { useState, useMemo } from "react"
import { Plus, Trash2, Edit2, Code2 } from "lucide-react"
import ProjectForm from "./forms/ProjectForm"

interface Project {
  id: string
  title: string
  description: string
  image: string
  technologies: string
}

export default function ProjectsManager() {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with real-time inventory management and payment integration",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop",
      technologies: "React, Node.js, MongoDB",
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const initialFormData = useMemo(() => ({
    title: "",
    description: "",
    image: "",
    technologies: ""
  }), [])
  const [formData, setFormData] = useState(initialFormData)
  const [editingId, setEditingId] = useState<string | null>(null)

  // Image upload is handled inside ProjectForm; remove the unused handler to satisfy the linter.
  const addProject = () => {
    if (formData.title && formData.description) {
      if (editingId) {
        setProjects(projects.map((p) => (p.id === editingId ? { ...formData, id: editingId } : p)))
        setEditingId(null)
      } else {
        setProjects([...projects, { ...formData, id: Date.now().toString() }])
      }
      setFormData({ title: "", description: "", image: "", technologies: "" })
      setShowForm(false)
    }
  }

  const editProject = (project: Project) => {
    setFormData({
      title: project.title,
      description: project.description,
      image: project.image,
      technologies: project.technologies,
    })
    setEditingId(project.id)
    setShowForm(true)
  }

  const deleteProject = (id: string) => {
    setProjects(projects.filter((p) => p.id !== id))
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Featured Projects</h1>
          <p className="text-gray-600">Showcase your best work and recent projects</p>
        </div>
        <button
          onClick={() => {
            setShowForm(!showForm)
            if (showForm) {
              setEditingId(null)
              setFormData({ title: "", description: "", image: "", technologies: "" })
            }
          }}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
        >
          <Plus size={20} /> Add Project
        </button>
      </div>

      {showForm && 
        <ProjectForm
          initialData={formData}
          onSubmit={(data) => {
            setFormData(data)
            if (data.title && data.description) {
              addProject()
            }
          }}
          onCancel={() => {
            setShowForm(false)
            setEditingId(null)
            setFormData(initialFormData)
          }}
          isEditing={!!editingId}
        />
      }

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group"
          >
            {project.image && (
              <div className="relative h-48 overflow-hidden bg-gray-100">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            )}
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-bold text-gray-900 flex-1">{project.title}</h3>
                <Code2 size={18} className="text-purple-600 flex-shrink-0" />
              </div>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{project.description}</p>
              <div className="flex flex-wrap gap-1 mb-4">
                {project.technologies.split(",").map((tech, i) => (
                  <span key={i} className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
                    {tech.trim()}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => editProject(project)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-amber-400 to-amber-500 text-purple-900 rounded-lg hover:from-amber-500 hover:to-amber-600 transition-all font-semibold shadow-md hover:shadow-lg"
                >
                  <Edit2 size={16} /> Edit
                </button>
                <button
                  onClick={() => deleteProject(project.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all font-semibold hover:shadow-md"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
