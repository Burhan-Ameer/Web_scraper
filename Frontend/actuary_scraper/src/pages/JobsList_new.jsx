import { useEffect, useState } from "react"
import { Link } from 'react-router-dom'
import { Briefcase, CheckCircle, XCircle, Database, Plus, Search, SlidersHorizontal, X } from 'lucide-react'
import { Api } from "../api/client"
import JobCard from "../components/JobCard"
import Pagination from "../components/Pagination"
import Spinner from "../components/Spinner"

export default function JobsList() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(10)
  const [count, setCount] = useState(0)
  const [filters, setFilters] = useState({})
  const [showFilters, setShowFilters] = useState(false)
  const [scrapeLoading, setScrapeLoading] = useState(false)
  const [scrapeResult, setScrapeResult] = useState(null)
  const [scrapeQuery, setScrapeQuery] = useState('')

  const hasActiveFilters = filters.job_type || filters.location || filters.sort

  useEffect(() => {
    fetchJobs()
  }, [page, perPage, filters])

  async function fetchJobs() {
    setLoading(true)
    setError(null)
    try {
      const params = { page, per_page: perPage, ...filters }
      const res = await Api.getJobs(params)
      // Backend returns jobs array directly, not wrapped in { data: [], count: 0 }
      setJobs(Array.isArray(res) ? res : [])
      setCount(Array.isArray(res) ? res.length : 0)
    } catch (err) {
      setError(err.message || "Failed to load jobs")
    } finally {
      setLoading(false)
    }
  }

  async function handleScrape() {
    if (!scrapeQuery.trim()) return alert("Please enter a search query")
    setScrapeLoading(true)
    setScrapeResult(null)
    try {
      const res = await Api.scrapeActuary(scrapeQuery.trim())
      setScrapeResult(res)
      // refresh list after scrape
      fetchJobs()
    } catch (err) {
      alert(err.message || "Scrape failed")
    } finally {
      setScrapeLoading(false)
    }
  }

  function updateFilter(key, value) {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  function clearFilters() {
    setFilters({})
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Scrape Section - Prominent placement */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Search className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Find New Jobs</h2>
                <p className="text-sm text-gray-600">Automatically scrape the latest actuarial positions</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <input 
                type="text"
                placeholder="Enter search terms (e.g., 'actuarial analyst', 'insurance')"
                value={scrapeQuery}
                onChange={(e) => setScrapeQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleScrape()}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              />
            </div>
            <button 
              onClick={handleScrape}
              disabled={scrapeLoading || !scrapeQuery.trim()}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 ${
                scrapeLoading || !scrapeQuery.trim()
                  ? 'bg-gray-400 cursor-not-allowed text-white' 
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md'
              }`}
            >
              {scrapeLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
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
        </div>

        {/* Scrape Result */}
        {scrapeResult && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
              <div>
                <p className="text-green-800 font-medium">
                  Scraping completed successfully!
                </p>
                <p className="text-green-700 text-sm">
                  Found {scrapeResult.total_scraped} jobs, inserted {scrapeResult.inserted_count} new ones
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Filters Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                showFilters || hasActiveFilters
                  ? 'bg-blue-100 text-blue-700 border border-blue-200'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
              {hasActiveFilters && (
                <span className="ml-2 bg-blue-500 text-white text-xs rounded-full px-2 py-0.5">
                  {Object.values(filters).filter(Boolean).length}
                </span>
              )}
            </button>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="inline-flex items-center px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800 transition-colors"
              >
                <X className="h-4 w-4 mr-1" />
                Clear filters
              </button>
            )}
          </div>

          {/* Active Filter Tags */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mb-4">
              {filters.job_type && (
                <div className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  Type: {filters.job_type}
                  <button
                    onClick={() => updateFilter('job_type', '')}
                    className="ml-2 hover:bg-blue-200 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
              {filters.location && (
                <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  Location: {filters.location}
                  <button
                    onClick={() => updateFilter('location', '')}
                    className="ml-2 hover:bg-green-200 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
              {filters.sort && (
                <div className="inline-flex items-center bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                  Sort: {filters.sort}
                  <button
                    onClick={() => updateFilter('sort', '')}
                    className="ml-2 hover:bg-purple-200 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Collapsible Filters Panel */}
          <div className={`transition-all duration-300 ease-in-out ${
            showFilters ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          }`}>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">Job Type</label>
                  <select 
                    value={filters.job_type || ''} 
                    onChange={e => updateFilter('job_type', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 hover:bg-white transition-colors"
                  >
                    <option value="">All types</option>
                    <option value="full-time">Full-time</option>
                    <option value="part-time">Part-time</option>
                    <option value="contract">Contract</option>
                    <option value="remote">Remote</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">Location</label>
                  <input 
                    placeholder="Enter location" 
                    value={filters.location || ''} 
                    onChange={e => updateFilter('location', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 hover:bg-white transition-colors"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">Sort By</label>
                  <select 
                    value={filters.sort || ''} 
                    onChange={e => updateFilter('sort', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 hover:bg-white transition-colors"
                  >
                    <option value="">Default</option>
                    <option value="-posting_date">Newest First</option>
                    <option value="posting_date">Oldest First</option>
                    <option value="title">Title A-Z</option>
                    <option value="-title">Title Z-A</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Jobs Grid */}
        {loading ? (
          <Spinner />
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-center">
              <XCircle className="h-5 w-5 text-red-400 mr-3" />
              <span className="text-red-800 font-medium">{error}</span>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((j) => (
                <JobCard key={j.id} job={j} />
              ))}
            </div>

            {jobs.length === 0 && (
              <div className="text-center py-16">
                <Briefcase className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your filters or scraping for new jobs to get started.
                </p>
                <div className="space-y-2 text-sm text-gray-400">
                  <p>• Use the filters above to refine your search</p>
                  <p>• Try the scrape feature to find new actuarial jobs</p>
                  <p>• Add jobs manually using the "Add Job" button</p>
                </div>
              </div>
            )}
          </>
        )}

        {/* Pagination */}
        {count > 0 && (
          <div className="mt-8">
            <Pagination 
              page={page} 
              perPage={perPage} 
              count={count} 
              onPageChange={setPage} 
              onPerPageChange={setPerPage} 
            />
          </div>
        )}
      </div>
    </div>
  )
}
