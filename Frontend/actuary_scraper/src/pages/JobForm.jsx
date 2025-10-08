

import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowLeft, Save, X } from 'lucide-react'
import { Api } from '../api/client'
import Spinner from '../components/Spinner'

export default function JobForm({ editMode }) {
  const { id } = useParams()
  const nav = useNavigate()
  const [form, setForm] = useState({
    title: '', company: '', location: '', posting_date: '', 
    job_type: '', tags: [], link: '', job_id: ''
  })
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => { 
    if (editMode && id) load() 
  }, [editMode, id])

  async function load() {
    setLoading(true)
    try {
      const res = await Api.getJob(id)
      // Backend returns job object directly, not wrapped in { data: job }
      setForm({ ...form, ...res })
    } catch (err) { 
      setError(err.message) 
    } finally { 
      setLoading(false) 
    }
  }

  function setField(k, v) { 
    setForm(prev => ({ ...prev, [k]: v })) 
  }

  function tagsFromInput(s) { 
    return s.split(',').map(t => t.trim()).filter(Boolean) 
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.title || !form.company) return alert('Title and company required')
    
    setSubmitting(true)
    const payload = { 
      ...form, 
      tags: Array.isArray(form.tags) ? form.tags : tagsFromInput(form.tags) 
    }
    
    try {
      if (editMode) { 
        await Api.updateJob(id, payload)
        alert('Updated successfully!')
        nav(`/jobs/${id}`) 
      } else { 
        const res = await Api.createJob(payload)
        alert('Created successfully!')
        // Backend returns { status: 'created', id: job.id }
        nav(`/jobs/${res.id}`) 
      }
    } catch (err) { 
      alert(err.message || 'Save failed') 
    } finally { 
      setSubmitting(false) 
    }
  }

  if (loading) return <Spinner text="Loading job data..." />

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link 
            to={editMode ? `/jobs/${id}` : "/"} 
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {editMode ? 'Back to Job' : 'Back to Jobs'}
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">
            {editMode ? 'Edit Job' : 'Create New Job'}
          </h1>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="text-red-800">{error}</div>
        </div>
      )}

      {/* Form Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Title *
              </label>
              <input
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={form.title}
                onChange={(e) => setField('title', e.target.value)}
                placeholder="e.g., Senior Actuary"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Company *
              </label>
              <input
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={form.company}
                onChange={(e) => setField('company', e.target.value)}
                placeholder="e.g., ACME Insurance"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Location
              </label>
              <input
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={form.location}
                onChange={(e) => setField('location', e.target.value)}
                placeholder="e.g., New York, NY"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Posting Date
              </label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={form.posting_date || ''}
                onChange={(e) => setField('posting_date', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Job Type
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                value={form.job_type || ''}
                onChange={(e) => setField('job_type', e.target.value)}
              >
                <option value="">Select type</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="remote">Remote</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                External Job ID
              </label>
              <input
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={form.job_id || ''}
                onChange={(e) => setField('job_id', e.target.value)}
                placeholder="external_123"
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Tags (comma separated)
              </label>
              <input
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={Array.isArray(form.tags) ? form.tags.join(', ') : form.tags}
                onChange={(e) => setField('tags', e.target.value)}
                placeholder="actuarial, insurance, senior"
              />
              <p className="text-sm text-gray-500">
                Separate multiple tags with commas
              </p>
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Link
              </label>
              <input
                type="url"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={form.link || ''}
                onChange={(e) => setField('link', e.target.value)}
                placeholder="https://example.com/job/123"
              />
            </div>
          </div>

          <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200 mt-6">
            <button
              type="button"
              onClick={() => nav(-1)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
            >
              <X className="h-4 w-4 mr-2" />
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:opacity-50"
            >
              <Save className="h-4 w-4 mr-2" />
              {submitting ? 'Saving...' : (editMode ? 'Update Job' : 'Create Job')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
