"use client"

import { useState } from "react"
import { Edit2, Save, X } from "lucide-react"

interface HeroData {
  title: string
  subtitle: string
  primaryButton: string
  secondaryButton: string
}

export default function HeroManager() {
  const [heroData, setHeroData] = useState<HeroData>({
    title: "Building Tomorrow's\nTechnology Today",
    subtitle: "Leading IT solutions and services company specializing in innovative software development, cloud solutions, and digital transformation for modern businesses.",
    primaryButton: "Get Started",
    secondaryButton: "Our Services"
  })

  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState<HeroData>(heroData)

  const handleSave = () => {
    setHeroData(editData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditData(heroData)
    setIsEditing(false)
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Hero Section Manager</h1>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Edit2 size={16} />
            Edit Hero
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Save size={16} />
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <X size={16} />
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Current Hero Content</h2>
        
        {isEditing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <textarea
                value={editData.title}
                onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
              <textarea
                value={editData.subtitle}
                onChange={(e) => setEditData({ ...editData, subtitle: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={4}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Primary Button</label>
                <input
                  type="text"
                  value={editData.primaryButton}
                  onChange={(e) => setEditData({ ...editData, primaryButton: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Secondary Button</label>
                <input
                  type="text"
                  value={editData.secondaryButton}
                  onChange={(e) => setEditData({ ...editData, secondaryButton: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900">Title:</h3>
              <p className="text-gray-700 whitespace-pre-line">{heroData.title}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Subtitle:</h3>
              <p className="text-gray-700">{heroData.subtitle}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-gray-900">Primary Button:</h3>
                <p className="text-gray-700">{heroData.primaryButton}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Secondary Button:</h3>
                <p className="text-gray-700">{heroData.secondaryButton}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}