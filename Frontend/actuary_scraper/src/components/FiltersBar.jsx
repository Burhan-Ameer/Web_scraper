import React, { useState } from 'react'
import { Search, Filter, Loader2 } from 'lucide-react'

export default function FiltersBar({ filters, onChange, onScrape, loading }) {
  const [local, setLocal] = useState(filters || {})

  function update(k, v) {
    const next = { ...local, [k]: v }
    setLocal(next)
    onChange && onChange(next)
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
      <div className="flex items-center gap-2 mb-6">
        <Filter className="h-5 w-5 text-gray-500" />
        <h2 className="text-lg font-semibold text-gray-900">Filter Jobs</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Job Type</label>
          <select 
            value={local.job_type || ''} 
            onChange={e => update('job_type', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white"
          >
            <option value="">All types</option>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="remote">Remote</option>
          </select>
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Location</label>
          <input 
            placeholder="Enter location" 
            value={local.location || ''} 
            onChange={e => update('location', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Sort By</label>
          <select 
            value={local.sort || ''} 
            onChange={e => update('sort', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-white"
          >
            <option value="">Default</option>
            <option value="-posting_date">Newest First</option>
            <option value="posting_date">Oldest First</option>
            <option value="title">Title A-Z</option>
            <option value="-title">Title Z-A</option>
          </select>
        </div>
      </div>
      
      <div className="border-t border-gray-200 pt-6">
        <div className="flex items-center gap-2 mb-4">
          <Search className="h-5 w-5 text-gray-500" />
          <h3 className="text-lg font-semibold text-gray-900">Scrape New Jobs</h3>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              placeholder="Enter search query (e.g. actuarial analyst)" 
              id="scrape-q"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>
          <button 
            onClick={() => onScrape && onScrape(document.getElementById('scrape-q').value)} 
            disabled={loading}
            className={`px-6 py-2 rounded-md font-medium transition-all duration-200 flex items-center gap-2 ${
              loading 
                ? 'bg-gray-400 cursor-not-allowed text-white' 
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md'
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Scraping...
              </>
            ) : (
              <>
                <Search className="h-4 w-4" />
                Scrape Jobs
              </>
            )}
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Search for new actuarial jobs and automatically add them to the database
        </p>
      </div>
    </div>
  )
}
