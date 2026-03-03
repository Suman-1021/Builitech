"use client"

interface JobFormData {
  title: string
  department: string
  location: string
  type: string
  description: string
  requirements: string
  salary: string
}

interface JobFormProps {
  initialData: JobFormData
  onSubmit: (data: JobFormData) => void
  onCancel: () => void
  isEditing: boolean
}

export default function JobForm({ initialData, onSubmit, onCancel, isEditing }: JobFormProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-purple-100">
      <h3 className="text-xl font-bold text-gray-900 mb-4">{isEditing ? "Edit Job Opening" : "New Job Opening"}</h3>
      <input
        type="text"
        placeholder="Job Title"
        value={initialData.title}
        onChange={(e) => onSubmit({ ...initialData, title: e.target.value })}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
      />
      <input
        type="text"
        placeholder="Department"
        value={initialData.department}
        onChange={(e) => onSubmit({ ...initialData, department: e.target.value })}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
      />
      <input
        type="text"
        placeholder="Location (e.g., Remote / San Francisco)"
        value={initialData.location}
        onChange={(e) => onSubmit({ ...initialData, location: e.target.value })}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
      />
      <input
        type="text"
        placeholder="Job Type (e.g., Full-time, Part-time)"
        value={initialData.type}
        onChange={(e) => onSubmit({ ...initialData, type: e.target.value })}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
      />
      <textarea
        placeholder="Job Description"
        value={initialData.description}
        onChange={(e) => onSubmit({ ...initialData, description: e.target.value })}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
        rows={3}
      />
      <textarea
        placeholder="Requirements (comma-separated)"
        value={initialData.requirements}
        onChange={(e) => onSubmit({ ...initialData, requirements: e.target.value })}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
        rows={2}
      />
      <input
        type="text"
        placeholder="Salary Range (e.g., $120k - $160k)"
        value={initialData.salary}
        onChange={(e) => onSubmit({ ...initialData, salary: e.target.value })}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
      />
      <div className="flex gap-3">
        <button
          onClick={() => onSubmit(initialData)}
          className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all font-semibold shadow-md hover:shadow-lg"
        >
          {isEditing ? "Update Job" : "Save Job"}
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