"use client"

import { useState } from "react"
import { Plus, Trash2, Edit2, Save, X } from "lucide-react"

interface Service {
  id: string
  icon: string
  title: string
  description: string
  color: string
  details: string
}

export default function ServicesManager() {
  const [services, setServices] = useState<Service[]>([
    {
      id: "1",
      icon: "💻",
      title: "Software Development",
      description: "Custom software solutions tailored to your business needs, from web applications to enterprise systems.",
      color: "from-purple-500 to-purple-700",
      details: "Our software development services include full-stack web development, API development, database design, and custom enterprise applications. We use modern technologies like React, Node.js, Python, and cloud platforms to deliver scalable and maintainable solutions."
    },
    {
      id: "2",
      icon: "☁️",
      title: "Cloud Solutions",
      description: "Migrate to the cloud and leverage scalable infrastructure with AWS, Azure, and Google Cloud.",
      color: "from-blue-500 to-blue-700",
      details: "We provide comprehensive cloud migration, infrastructure setup, DevOps automation, and cloud-native application development. Our experts help optimize costs, improve security, and ensure high availability of your cloud resources."
    },
    {
      id: "3",
      icon: "📱",
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications for iOS and Android that engage your users.",
      color: "from-yellow-400 to-yellow-600",
      details: "From concept to deployment, we create engaging mobile apps using React Native, Flutter, and native iOS/Android development. Our solutions include UI/UX design, backend integration, and app store optimization."
    },
    {
      id: "4",
      icon: "🎨",
      title: "UI/UX Design",
      description: "Beautiful and intuitive user interfaces that provide exceptional user experiences.",
      color: "from-pink-500 to-pink-700",
      details: "Our design team creates user-centered interfaces with research-driven design processes. We deliver wireframes, prototypes, design systems, and pixel-perfect implementations that enhance user satisfaction and business goals."
    },
    {
      id: "5",
      icon: "🔒",
      title: "Cybersecurity",
      description: "Protect your business with comprehensive security solutions and threat management.",
      color: "from-red-500 to-red-700",
      details: "We offer vulnerability assessments, penetration testing, security audits, incident response, and compliance consulting. Our security experts implement multi-layered protection to safeguard your digital assets."
    },
    {
      id: "6",
      icon: "🤖",
      title: "AI & Machine Learning",
      description: "Harness the power of AI and ML to automate processes and gain valuable insights.",
      color: "from-purple-600 to-purple-800",
      details: "Our AI solutions include machine learning models, natural language processing, computer vision, and predictive analytics. We help businesses automate workflows, improve decision-making, and unlock new opportunities."
    }
  ])

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Omit<Service, 'id'>>({
    icon: "",
    title: "",
    description: "",
    color: "",
    details: ""
  })

  const resetForm = () => {
    setFormData({
      icon: "",
      title: "",
      description: "",
      color: "",
      details: ""
    })
    setEditingId(null)
    setShowForm(false)
  }

  const handleAdd = () => {
    resetForm()
    setShowForm(true)
  }

  const handleEdit = (service: Service) => {
    setFormData(service)
    setEditingId(service.id)
    setShowForm(true)
  }

  const handleSave = () => {
    if (editingId) {
      setServices(services.map(s => s.id === editingId ? { ...formData, id: editingId } : s))
    } else {
      setServices([...services, { ...formData, id: Date.now().toString() }])
    }
    resetForm()
  }

  const handleDelete = (id: string) => {
    setServices(services.filter(s => s.id !== id))
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Services Manager</h1>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus size={16} />
          Add Service
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">{editingId ? 'Edit Service' : 'Add New Service'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Icon (emoji)</label>
              <input
                type="text"
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="💻"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Color Class</label>
              <input
                type="text"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="from-purple-500 to-purple-700"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Details</label>
              <textarea
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows={4}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Save size={16} className="inline mr-1" />
              Save
            </button>
            <button
              onClick={resetForm}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <X size={16} className="inline mr-1" />
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-4">
        {services.map((service) => (
          <div key={service.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="text-3xl">{service.icon}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-700 mb-2">{service.description}</p>
                  <p className="text-gray-600 text-sm mb-2">Color: {service.color}</p>
                  <p className="text-gray-600">{service.details}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(service)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit2 size={16} />
                </button>
                <button
                  onClick={() => handleDelete(service.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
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