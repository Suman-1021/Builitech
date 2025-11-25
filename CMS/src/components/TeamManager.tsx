"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Plus, Trash2, Edit2, Mail, Linkedin, Upload } from "lucide-react"

interface TeamMember {
  id: string
  name: string
  position: string
  bio: string
  photo: string
}

export default function TeamManager() {
  const [team, setTeam] = useState<TeamMember[]>([
    {
      id: "1",
      name: "John Smith",
      position: "Lead Developer",
      bio: "Expert in full-stack development with 10+ years experience",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      position: "UX Designer",
      bio: "Creative designer specializing in user experience and interface design",
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
  ])

  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: "", position: "", bio: "", photo: "" })
  const [editingId, setEditingId] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData({ ...formData, photo: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const addTeamMember = () => {
    if (formData.name && formData.position) {
      if (editingId) {
        setTeam(team.map((m) => (m.id === editingId ? { ...formData, id: editingId } : m)))
        setEditingId(null)
      } else {
        setTeam([...team, { ...formData, id: Date.now().toString() }])
      }
      setFormData({ name: "", position: "", bio: "", photo: "" })
      setShowForm(false)
    }
  }

  const editTeamMember = (member: TeamMember) => {
    setFormData({ name: member.name, position: member.position, bio: member.bio, photo: member.photo })
    setEditingId(member.id)
    setShowForm(true)
  }

  const deleteTeamMember = (id: string) => {
    setTeam(team.filter((m) => m.id !== id))
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Team Members</h1>
          <p className="text-gray-600">Showcase your talented team and their expertise</p>
        </div>
        <button
          onClick={() => {
            setShowForm(!showForm)
            if (showForm) {
              setEditingId(null)
              setFormData({ name: "", position: "", bio: "", photo: "" })
            }
          }}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
        >
          <Plus size={20} /> Add Member
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-purple-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">{editingId ? "Edit Team Member" : "New Team Member"}</h3>
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
          />
          <input
            type="text"
            placeholder="Position/Title"
            value={formData.position}
            onChange={(e) => setFormData({ ...formData, position: e.target.value })}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
          />
          <textarea
            placeholder="Bio/Description"
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            rows={3}
          />
          <div className="mb-4">
            <input type="file" ref={fileInputRef} onChange={handlePhotoUpload} accept="image/*" className="hidden" />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-purple-300 rounded-lg hover:border-purple-500 transition-all font-semibold text-purple-600 hover:bg-purple-50"
            >
              <Upload size={20} /> {formData.photo ? "Change Photo" : "Upload Photo"}
            </button>
            {formData.photo && (
              <div className="mt-3 relative w-32 h-32 mx-auto">
                <img
                  src={formData.photo || "/placeholder.svg"}
                  alt="Preview"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            )}
          </div>
          <div className="flex gap-3">
            <button
              onClick={addTeamMember}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all font-semibold shadow-md hover:shadow-lg"
            >
              {editingId ? "Update Member" : "Add Member"}
            </button>
            <button
              onClick={() => {
                setShowForm(false)
                setEditingId(null)
                setFormData({ name: "", position: "", bio: "", photo: "" })
              }}
              className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-semibold"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((member) => (
          <div
            key={member.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group"
          >
            {member.photo && (
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-purple-100 to-amber-100">
                <img
                  src={member.photo || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            )}
            <div className="p-5 text-center">
              <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
              <p className="text-purple-600 font-semibold text-sm mb-3 bg-purple-50 inline-block px-3 py-1 rounded-full">
                {member.position}
              </p>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{member.bio}</p>
              <div className="flex gap-2 mb-4">
                <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all text-xs font-semibold">
                  <Mail size={14} />
                </button>
                <button className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all text-xs font-semibold">
                  <Linkedin size={14} />
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => editTeamMember(member)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-amber-400 to-amber-500 text-purple-900 rounded-lg hover:from-amber-500 hover:to-amber-600 transition-all font-semibold shadow-md hover:shadow-lg text-sm"
                >
                  <Edit2 size={16} /> Edit
                </button>
                <button
                  onClick={() => deleteTeamMember(member.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all font-semibold hover:shadow-md text-sm"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
    