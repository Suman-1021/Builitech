"use client"

import { useState } from "react"
import { Edit2, Save, X } from "lucide-react"

interface ContactData {
  emails: string[]
  phones: string[]
  address: {
    street: string
    city: string
    country: string
  }
  socialLinks: {
    facebook: string
    twitter: string
    linkedin: string
    instagram: string
  }
}

export default function ContactManager() {
  const [contactData, setContactData] = useState<ContactData>({
    emails: ["info@builitech.com", "support@builitech.com"],
    phones: ["+01-420339", "+01-420340"],
    address: {
      street: "123 Street",
      city: "Mahalaxmisthan, Lalitpur",
      country: "Nepal"
    },
    socialLinks: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
      instagram: "#"
    }
  })

  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState<ContactData>(contactData)

  const handleSave = () => {
    setContactData(editData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditData(contactData)
    setIsEditing(false)
  }

  const updateEmails = (emails: string[]) => {
    setEditData({ ...editData, emails })
  }

  const updatePhones = (phones: string[]) => {
    setEditData({ ...editData, phones })
  }

  const updateAddress = (address: typeof editData.address) => {
    setEditData({ ...editData, address })
  }

  const updateSocialLinks = (socialLinks: typeof editData.socialLinks) => {
    setEditData({ ...editData, socialLinks })
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Contact Information Manager</h1>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Edit2 size={16} />
            Edit Contact Info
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
        {/* Emails */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Email Addresses</h2>
          {isEditing ? (
            <div className="space-y-2">
              {editData.emails.map((email, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      const newEmails = [...editData.emails]
                      newEmails[index] = e.target.value
                      updateEmails(newEmails)
                    }}
                    className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <button
                    onClick={() => updateEmails(editData.emails.filter((_, i) => i !== index))}
                    className="px-3 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
              <button
                onClick={() => updateEmails([...editData.emails, ""])}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Add Email
              </button>
            </div>
          ) : (
            <div className="space-y-1">
              {contactData.emails.map((email, index) => (
                <p key={index} className="text-gray-700">{email}</p>
              ))}
            </div>
          )}
        </div>

        {/* Phones */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Phone Numbers</h2>
          {isEditing ? (
            <div className="space-y-2">
              {editData.phones.map((phone, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      const newPhones = [...editData.phones]
                      newPhones[index] = e.target.value
                      updatePhones(newPhones)
                    }}
                    className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <button
                    onClick={() => updatePhones(editData.phones.filter((_, i) => i !== index))}
                    className="px-3 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
              <button
                onClick={() => updatePhones([...editData.phones, ""])}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Add Phone
              </button>
            </div>
          ) : (
            <div className="space-y-1">
              {contactData.phones.map((phone, index) => (
                <p key={index} className="text-gray-700">{phone}</p>
              ))}
            </div>
          )}
        </div>

        {/* Address */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Address</h2>
          {isEditing ? (
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Street</label>
                <input
                  type="text"
                  value={editData.address.street}
                  onChange={(e) => updateAddress({ ...editData.address, street: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input
                  type="text"
                  value={editData.address.city}
                  onChange={(e) => updateAddress({ ...editData.address, city: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                <input
                  type="text"
                  value={editData.address.country}
                  onChange={(e) => updateAddress({ ...editData.address, country: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
          ) : (
            <div className="text-gray-700">
              <p>{contactData.address.street}</p>
              <p>{contactData.address.city}</p>
              <p>{contactData.address.country}</p>
            </div>
          )}
        </div>

        {/* Social Links */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Social Media Links</h2>
          {isEditing ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(editData.socialLinks).map(([platform, url]) => (
                <div key={platform}>
                  <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">{platform}</label>
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => updateSocialLinks({ ...editData.socialLinks, [platform]: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder={`https://${platform}.com/yourpage`}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(contactData.socialLinks).map(([platform, url]) => (
                <div key={platform}>
                  <span className="font-medium text-gray-900 capitalize">{platform}: </span>
                  <a href={url} className="text-purple-600 hover:text-purple-800" target="_blank" rel="noopener noreferrer">
                    {url}
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}