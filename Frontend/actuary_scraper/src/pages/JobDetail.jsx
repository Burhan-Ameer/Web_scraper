
import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Edit, Trash2, ExternalLink, MapPin, Calendar, Building2, Tag } from 'lucide-react'
import { Api } from '../api/client'
import Spinner from '../components/Spinner'
import ConfirmModal from '../components/ConfirmModal'
import TagChip from '../components/TagChip'

export default function JobDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [confirmOpen, setConfirmOpen] = useState(false)

  useEffect(() => { fetchJob() }, [id])

  async function fetchJob() {
    setLoading(true)
    setError(null)
    try {
      const res = await Api.getJob(id)
      // Backend returns job object directly, not wrapped in { data: job }
      setJob(res)
    } catch (err) { 
      setError(err.message || 'Failed to load job')
    } finally { 
      setLoading(false) 
    }
  }

  async function handleDelete() {
    try {
      await Api.deleteJob(id)
      nav('/')
    } catch (err) { 
      alert(err.message || 'Delete failed') 
    }
  }

  if (loading) return <Spinner text="Loading job details..." />
  if (error) return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-6">
      <div className="flex items-center">
        <div className="text-red-600">{error}</div>
      </div>
    </div>
  )
  if (!job) return (
    <div className="text-center py-12">
      <div className="text-gray-500">Job not found</div>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link 
          to="/" 
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Jobs
        </Link>
        <div className="flex items-center space-x-3">
          <Link 
            to={`/jobs/${id}/edit`} 
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Link>
          <button 
            onClick={() => setConfirmOpen(true)} 
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </button>
        </div>
      </div>

      {/* Job Details Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
              <div className="flex items-center text-gray-600 mb-4">
                <Building2 className="h-5 w-5 mr-2" />
                <span className="text-xl font-semibold">{job.company}</span>
              </div>
            </div>
            {job.job_type && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                {job.job_type}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {job.location && (
              <div className="flex items-center text-gray-600">
                <MapPin className="h-5 w-5 mr-3 text-gray-400" />
                <span>{job.location}</span>
              </div>
            )}
            
            {job.posting_date && (
              <div className="flex items-center text-gray-600">
                <Calendar className="h-5 w-5 mr-3 text-gray-400" />
                <span>Posted: {job.posting_date}</span>
              </div>
            )}
            
            {job.job_id && (
              <div className="flex items-center text-gray-600">
                <Tag className="h-5 w-5 mr-3 text-gray-400" />
                <span>Job ID: {job.job_id}</span>
              </div>
            )}
            
            {job.link && (
              <div className="flex items-center">
                <ExternalLink className="h-5 w-5 mr-3 text-gray-400" />
                <a 
                  href={job.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 hover:underline transition-colors"
                >
                  View Original Posting
                </a>
              </div>
            )}
          </div>

          {job.tags && job.tags.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag, i) => (
                  <TagChip key={i} label={tag} variant="primary" />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <ConfirmModal 
        open={confirmOpen} 
        title="Delete Job" 
        message="Are you sure you want to delete this job? This action cannot be undone." 
        onCancel={() => setConfirmOpen(false)} 
        onConfirm={handleDelete} 
      />
    </div>
  )
}
