"use client"

import { useState } from "react"
import { Edit2, Save, X } from "lucide-react"

interface AboutData {
  story: string
  mission: string
  vision: string
  values: {
    innovation: { title: string; description: string; detail: string }
    collaboration: { title: string; description: string; detail: string }
    excellence: { title: string; description: string; detail: string }
  }
  stats: {
    years: number
    projects: number
    clients: number
    team: number
  }
}

export default function AboutManager() {
  const [aboutData, setAboutData] = useState<AboutData>({
    story: "Founded with a vision to transform businesses through innovative technology, BuiliTech has grown into a trusted partner for companies seeking digital excellence. We combine cutting-edge technology with strategic thinking to deliver solutions that drive real business results. Our team of experienced developers, designers, and consultants work collaboratively to create custom solutions tailored to your unique business needs. We pride ourselves on our commitment to quality, innovation, and client success.",
    mission: "To empower businesses with innovative technology solutions that drive growth, efficiency, and competitive advantage in the digital age.",
    vision: "To be the leading IT solutions provider, recognized for our innovation, excellence, and commitment to transforming businesses through technology.",
    values: {
      innovation: {
        title: "Innovation",
        description: "Pushing boundaries with cutting-edge solutions that redefine industry standards.",
        detail: "We constantly explore emerging technologies and methodologies to deliver forward-thinking solutions that keep our clients ahead of the curve."
      },
      collaboration: {
        title: "Collaboration",
        description: "Working together to achieve excellence through shared knowledge and teamwork.",
        detail: "Our diverse team brings together unique perspectives, fostering an environment where ideas flourish and collective success is celebrated."
      },
      excellence: {
        title: "Excellence",
        description: "Delivering quality in everything we do, from code to customer service.",
        detail: "We maintain the highest standards in our work, ensuring that every project not only meets but exceeds expectations through rigorous quality assurance."
      }
    },
    stats: {
      years: 10,
      projects: 500,
      clients: 200,
      team: 50
    }
  })

  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState<AboutData>(aboutData)

  const handleSave = () => {
    setAboutData(editData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditData(aboutData)
    setIsEditing(false)
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">About Us Manager</h1>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Edit2 size={16} />
            Edit About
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

      <div className="space-y-6">
        {/* Story */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Our Story</h2>
          {isEditing ? (
            <textarea
              value={editData.story}
              onChange={(e) => setEditData({ ...editData, story: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows={6}
            />
          ) : (
            <p className="text-gray-700">{aboutData.story}</p>
          )}
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Our Mission</h2>
            {isEditing ? (
              <textarea
                value={editData.mission}
                onChange={(e) => setEditData({ ...editData, mission: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={4}
              />
            ) : (
              <p className="text-gray-700">{aboutData.mission}</p>
            )}
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Our Vision</h2>
            {isEditing ? (
              <textarea
                value={editData.vision}
                onChange={(e) => setEditData({ ...editData, vision: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={4}
              />
            ) : (
              <p className="text-gray-700">{aboutData.vision}</p>
            )}
          </div>
        </div>

        {/* Values */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(editData.values).map(([key, value]) => (
              <div key={key} className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">{value.title}</h3>
                {isEditing ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={value.title}
                      onChange={(e) => setEditData({
                        ...editData,
                        values: {
                          ...editData.values,
                          [key]: { ...value, title: e.target.value }
                        }
                      })}
                      className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Title"
                    />
                    <textarea
                      value={value.description}
                      onChange={(e) => setEditData({
                        ...editData,
                        values: {
                          ...editData.values,
                          [key]: { ...value, description: e.target.value }
                        }
                      })}
                      className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      rows={2}
                      placeholder="Description"
                    />
                    <textarea
                      value={value.detail}
                      onChange={(e) => setEditData({
                        ...editData,
                        values: {
                          ...editData.values,
                          [key]: { ...value, detail: e.target.value }
                        }
                      })}
                      className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      rows={3}
                      placeholder="Detail"
                    />
                  </div>
                ) : (
                  <div>
                    <p className="text-gray-700 mb-2">{value.description}</p>
                    <p className="text-gray-600 text-sm">{value.detail}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Statistics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(editData.stats).map(([key, value]) => (
              <div key={key} className="text-center">
                <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">{key}</label>
                {isEditing ? (
                  <input
                    type="number"
                    value={value}
                    onChange={(e) => setEditData({
                      ...editData,
                      stats: {
                        ...editData.stats,
                        [key]: parseInt(e.target.value) || 0
                      }
                    })}
                    className="w-full p-2 border border-gray-300 rounded text-center focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                ) : (
                  <div className="text-2xl font-bold text-purple-600">{value}+</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}