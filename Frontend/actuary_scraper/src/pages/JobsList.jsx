import { useEffect, useState, useCallback } from "react"
import { Link, useSearchParams } from 'react-router-dom'
import { 
  Briefcase, 
  XCircle, 
  Database, 
  Plus, 
  Search, 
  SlidersHorizontal, 
  X,
  CheckCircle // Added: Assuming this is from 'lucide-react' for the scrape result (I will remove the scrape result block, but will add the import)
} from 'lucide-react'
import { Api } from "../api/client"
import JobCard from "../components/JobCard"
import Pagination from "../components/Pagination"
import Spinner from "../components/Spinner"

// Assuming the API response for getJobs is now structured as { data: [job1, job2, ...], count: total_count }
// and it handles filtering/pagination based on params.

export default function JobsList() {
  const [jobs, setJobs] = useState([]) // Stores the currently displayed page of jobs
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(10)
  const [count, setCount] = useState(0) // Total count from API for pagination
  
  // Use URL search params for search and filters to make the URL shareable and bookmarkable
  const [searchParams, setSearchParams] = useSearchParams()
  
  const initialSearchTerm = searchParams.get('q') || ''
  const initialJobType = searchParams.get('job_type') || ''
  const initialLocation = searchParams.get('location') || ''
  const initialSort = searchParams.get('sort') || ''
  
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm)
  const [filters, setFilters] = useState({
    job_type: initialJobType,
    location: initialLocation,
    sort: initialSort,
  })

  const [showFilters, setShowFilters] = useState(false)

  // NOTE: You had a state 'filteredJobs' and two useEffects for 'fetchJobs' and 'filterJobs'.
  // This is replaced by one centralized function that fetches *already filtered/searched* data
  // from the backend, which is the standard practice for large datasets.
  
  // The 'jobs' state will now hold the final list for the current page.

  // Re-run fetchJobs whenever page, perPage, or any filter/search state changes
  useEffect(() => {
    // 1. Update URL search params whenever state changes
    const newSearchParams = new URLSearchParams()
    if (searchTerm) newSearchParams.set('q', searchTerm)
    if (filters.job_type) newSearchParams.set('job_type', filters.job_type)
    if (filters.location) newSearchParams.set('location', filters.location)
    if (filters.sort) newSearchParams.set('sort', filters.sort)
    if (page > 1) newSearchParams.set('page', page)
    if (perPage !== 10) newSearchParams.set('per_page', perPage)
    
    setSearchParams(newSearchParams, { replace: true })
    
    // 2. Fetch data (which now includes all params)
    fetchJobs()
  }, [page, perPage, searchTerm, filters, setSearchParams])


  // Centralized function to fetch jobs using all current state
  const fetchJobs = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    // Combine all parameters for the API call
    const params = {
      page,
      per_page: perPage,
      q: searchTerm, // Send search term to API
      ...filters // Send other filters to API
    }
    
    try {
      // ASSUMPTION: Api.getJobs now accepts a params object and returns { data: [jobs...], count: totalCount }
      const res = await Api.getJobs(params) 
      
      // Check if the API returned the expected structure
      if (res && Array.isArray(res.data) && typeof res.count === 'number') {
        setJobs(res.data)
        setCount(res.count)
      } else {
        // Fallback for previous simple array response, but this is less useful for pagination
        // If your API can't handle the params, this will still lead to incorrect pagination/filtering
        setJobs(Array.isArray(res) ? res : [])
        setCount(Array.isArray(res) ? res.length : 0) // The count will be wrong for true pagination
        // Note: For proper pagination, the API MUST return the total count.
      }
      
    } catch (err) {
      console.error("Fetch Jobs Error:", err)
      setError(err.message || "Failed to load jobs")
      setJobs([])
      setCount(0)
    } finally {
      setLoading(false)
    }
  }, [page, perPage, searchTerm, filters])


  function updateFilter(key, value) {
    // Reset page to 1 when any filter/search is changed
    setPage(1)
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  function clearSearchTerm() {
    setPage(1)
    setSearchTerm('')
  }

  function clearFilters() {
    setPage(1)
    setSearchTerm('')
    setFilters({})
  }
  
  const hasActiveFilters = searchTerm || filters.job_type || filters.location || filters.sort
  // The job list is now 'jobs', as they are already filtered by the API.

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}


      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Search Section */}
        <div className="mb-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search jobs by title, company, location, or skills..."
              value={searchTerm}
              // Update state immediately, useEffect will handle the API call debounce/fetch logic
              onChange={(e) => {
                setSearchTerm(e.target.value)
                setPage(1) // Reset page on search change
              }} 
              className="block w-full pl-12 pr-12 py-4 text-lg border-0 rounded-2xl bg-white shadow-lg ring-1 ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
            />
            {searchTerm && (
              <button
                onClick={clearSearchTerm} // Use dedicated function
                className="absolute inset-y-0 right-0 pr-4 flex items-center"
              >
                <X className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
              </button>
            )}
          </div>
        </div>

        {/* --- REMOVED SCRAPE RESULT BLOCK --- 
          It was referencing 'scrapeResult' which was not defined in state or props.
        */}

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
                  {Object.values(filters).filter(Boolean).length + (searchTerm ? 1 : 0)}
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
              {searchTerm && (
                <div className="inline-flex items-center bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                  <Search className="h-3 w-3 mr-1" />
                  "{searchTerm}"
                  <button
                    onClick={clearSearchTerm}
                    className="ml-2 hover:bg-orange-200 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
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

            {/* No Match/Empty State */}
            {jobs.length === 0 && (hasActiveFilters || count > 0) && (
              <div className="text-center py-16">
                <Search className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">No jobs match your criteria</h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your search terms or clearing the filters.
                </p>
                <button 
                  onClick={clearFilters}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {jobs.length === 0 && !hasActiveFilters && count === 0 && (
              <div className="text-center py-16">
                <Briefcase className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-500 mb-6">
                  Get started by adding jobs manually or visiting the scraped jobs page.
                </p>
                <div className="flex justify-center space-x-4">
                  <Link 
                    to="/jobs/new"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Job
                  </Link>
                  <Link 
                    to="/scraped-jobs"
                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                  >
                    <Database className="h-4 w-4 mr-2" />
                    Scrape Jobs
                  </Link>
                </div>
              </div>
            )}
          </>
        )}

        {/* Pagination */}
        {jobs.length > 0 && (
          <div className="mt-8">
            <Pagination 
              page={page} 
              perPage={perPage} 
              count={count} // Use the total count from the API
              onPageChange={setPage} 
              onPerPageChange={setPerPage} 
            />
          </div>
        )}
      </div>
    </div>
  )
}