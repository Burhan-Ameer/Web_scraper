import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Calendar, Building2, ExternalLink } from 'lucide-react'
import TagChip from './TagChip'

export default function JobCard({ job }) {
  return (
    <article className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-lg hover:border-gray-300 transition-all duration-200 group">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
          <Link to={`/jobs/${job.id}`} className="flex items-center gap-2">
            {job.title}
            <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </h3>
        {job.job_type && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {job.job_type}
          </span>
        )}
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-gray-600">
          <Building2 className="h-4 w-4 mr-2 text-gray-400" />
          <span className="font-medium">{job.company}</span>
        </div>
        
        {job.location && (
          <div className="flex items-center text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-gray-400" />
            <span>{job.location}</span>
          </div>
        )}
        
        {job.posting_date && (
          <div className="flex items-center text-gray-600">
            <Calendar className="h-4 w-4 mr-2 text-gray-400" />
            <span>{job.posting_date}</span>
          </div>
        )}
      </div>
      
      {job.tags && job.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {job.tags.slice(0, 3).map((t, i) => <TagChip key={i} label={t} />)}
          {job.tags.length > 3 && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
              +{job.tags.length - 3} more
            </span>
          )}
        </div>
      )}
      
      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <Link 
          to={`/jobs/${job.id}`}
          className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
        >
          View Details →
        </Link>
        {job.link && (
          <a 
            href={job.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
    </article>
  )
}
