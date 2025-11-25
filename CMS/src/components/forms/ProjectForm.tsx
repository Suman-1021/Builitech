"use client"

import { useRef } from "react"
import { Upload } from "lucide-react"

interface ProjectFormData {
  title: string
  description: string
  image: string
  technologies: string
}

interface ProjectFormProps {
  initialData: ProjectFormData
  onSubmit: (data: ProjectFormData) => void
  onCancel: () => void
  isEditing: boolean
}

export default function ProjectForm({ initialData, onSubmit, onCancel, isEditing }: ProjectFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        onSubmit({ ...initialData, image: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-purple-100">
      <h3 className="text-xl font-bold text-gray-900 mb-4">{isEditing ? "Edit Project" : "New Project"}</h3>
      <input
        type="text"
        placeholder="Project Title"
        value={initialData.title}
        onChange={(e) => onSubmit({ ...initialData, title: e.target.value })}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
      />
      <textarea
        placeholder="Project Description"
        value={initialData.description}
        onChange={(e) => onSubmit({ ...initialData, description: e.target.value })}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
        rows={3}
      />
      <div className="mb-4">
        <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-purple-300 rounded-lg hover:border-purple-500 transition-all font-semibold text-purple-600 hover:bg-purple-50"
        >
          <Upload size={20} /> {initialData.image ? "Change Image" : "Upload Image"}
        </button>
        {initialData.image && (
          <div className="mt-3 relative w-32 h-32">
            <img src={initialData.image} alt="Preview" className="w-full h-full object-cover rounded-lg" />
          </div>
        )}
      </div>
      <input
        type="text"
        placeholder="Technologies (comma-separated)"
        value={initialData.technologies}
        onChange={(e) => onSubmit({ ...initialData, technologies: e.target.value })}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
      />
      <div className="flex gap-3">
        <button
          onClick={() => onSubmit(initialData)}
          className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all font-semibold shadow-md hover:shadow-lg"
        >
          {isEditing ? "Update Project" : "Save Project"}
        </button>
        <button
          onClick={onCancel}
          className="flex-1 px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all font-semibold"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}