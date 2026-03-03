"use client"

import { useState, useEffect, useMemo } from "react"
import { Plus, Trash2, Edit2, Briefcase, DollarSign } from "lucide-react"
import JobForm from "./forms/JobForm"
import { jobsApi, type Job } from "../api"

export default function JobsManager() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadJobs()
  }, [])

  const loadJobs = async () => {
    try {
      const data = await jobsApi.getAll()
      setJobs(data)
    } catch (error) {
      console.error('Failed to load jobs:', error)
    } finally {
      setLoading(false)
    }
  }

  const [showForm, setShowForm] = useState(false)
  const initialFormData = useMemo(() => ({ 
    title: "", 
    department: "", 
    location: "",
    type: "",
    description: "", 
    requirements: "", 
    salary: "" 
  }), [])
  const [formData, setFormData] = useState(initialFormData)
  const [editingId, setEditingId] = useState<string | null>(null)

  const addJob = async () => {
    if (formData.title && formData.department) {
      try {
        if (editingId) {
          const updatedJob = await jobsApi.update(parseInt(editingId), formData)
          setJobs(jobs.map((j) => (j.id === parseInt(editingId) ? updatedJob : j)))
          setEditingId(null)
        } else {
          const newJob = await jobsApi.create(formData)
          setJobs([...jobs, newJob])
        }
        setFormData({ title: "", department: "", location: "", type: "", description: "", requirements: "", salary: "" })
        setShowForm(false)
      } catch (error) {
        console.error('Failed to save job:', error)
      }
    }
  }

  const editJob = (job: Job) => {
    setFormData({
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
      description: job.description,
      requirements: job.requirements,
      salary: job.salary,
    })
    setEditingId(job.id.toString())
    setShowForm(true)
  }

  const deleteJob = async (id: string) => {
    try {
      await jobsApi.delete(parseInt(id))
      setJobs(jobs.filter((j) => j.id !== parseInt(id)))
    } catch (error) {
      console.error('Failed to delete job:', error)
    }
  }

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center">Loading jobs...</div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Job Openings</h1>
          <p className="text-gray-600">Manage and publish job listings to attract top talent</p>
        </div>
        <button
          onClick={() => {
            setShowForm(!showForm)
            if (showForm) {
              setEditingId(null)
              setFormData({ title: "", department: "", location: "", type: "", description: "", requirements: "", salary: "" })
            }
          }}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
        >
          <Plus size={20} /> Add Job
        </button>
      </div>

      {showForm && 
        <JobForm
          initialData={formData}
          onSubmit={(data) => {
            setFormData(data)
            if (data.title && data.department) {
              addJob()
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

      <div className="space-y-4">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Briefcase size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                    <p className="text-purple-600 font-semibold text-sm">{job.department}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-lg">
                <DollarSign size={18} className="text-amber-600" />
                <p className="text-amber-700 font-bold">{job.salary}</p>
              </div>
            </div>

            <p className="text-gray-600 mb-3 leading-relaxed">{job.description}</p>

            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs font-semibold text-gray-700 mb-2 uppercase">Requirements:</p>
              <div className="flex flex-wrap gap-2">
                {job.requirements.split(",").map((req, i) => (
                  <span key={i} className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
                    {req.trim()}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => editJob(job)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-amber-400 to-amber-500 text-purple-900 rounded-lg hover:from-amber-500 hover:to-amber-600 transition-all font-semibold shadow-md hover:shadow-lg"
              >
                <Edit2 size={18} /> Edit
              </button>
              <button
                onClick={() => deleteJob(job.id.toString())}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all font-semibold hover:shadow-md"
              >
                <Trash2 size={18} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
