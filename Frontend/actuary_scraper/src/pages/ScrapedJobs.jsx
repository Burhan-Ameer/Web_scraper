import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Database, ExternalLink, MapPin, Calendar, Building2, Tag, Search, Filter, X, SlidersHorizontal, CheckCircle } from 'lucide-react'
import { Api } from '../api/client'
import Spinner from '../components/Spinner'
import TagChip from '../components/TagChip'

export default function ScrapedJobs() {
  const [jobs, setJobs] = useState([])
  const [filteredJobs, setFilteredJobs] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    location: '',
    job_type: '',
    company: ''
  })
  const [showFilters, setShowFilters] = useState(false)
  const [scrapeLoading, setScrapeLoading] = useState(false)
  const [scrapeResult, setScrapeResult] = useState(null)
  const [scrapeQuery, setScrapeQuery] = useState('')
  const [scrapeProgress, setScrapeProgress] = useState('')

  useEffect(() => {
    fetchScrapedJobs()
  }, [])

  useEffect(() => {
    filterJobs()
  }, [jobs, searchTerm, filters])

  async function fetchScrapedJobs() {
    setLoading(true)
    setError(null)
    try {
      const data = await Api.getActuaryJobs()
      setJobs(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.message || 'Failed to load scraped jobs')
    } finally {
      setLoading(false)
    }
  }

  function filterJobs() {
    let filtered = jobs

    // Text search across title, company, location
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(job =>
        job.title?.toLowerCase().includes(term) ||
        job.company?.toLowerCase().includes(term) ||
        job.location?.toLowerCase().includes(term) ||
        job.tags?.some(tag => tag.toLowerCase().includes(term))
      )
    }

    // Filter by location
    if (filters.location) {
      filtered = filtered.filter(job =>
        job.location?.toLowerCase().includes(filters.location.toLowerCase())
      )
    }

    // Filter by job type
    if (filters.job_type) {
      filtered = filtered.filter(job =>
        job.job_type?.toLowerCase().includes(filters.job_type.toLowerCase())
      )
    }

    // Filter by company
    if (filters.company) {
      filtered = filtered.filter(job =>
        job.company?.toLowerCase().includes(filters.company.toLowerCase())
      )
    }

    setFilteredJobs(filtered)
  }

  function updateFilter(key, value) {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  function clearFilters() {
    setSearchTerm('')
    setFilters({ location: '', job_type: '', company: '' })
  }

  async function handleScrape() {
    if (!scrapeQuery.trim()) return alert("Please enter a search query")
    setScrapeLoading(true)
    setScrapeResult(null)
    setError(null) // Clear any previous errors
    setScrapeProgress('Initializing scraper...')
    
    try {
      console.log('Starting scrape for query:', scrapeQuery.trim())
      
      // Show progress updates
      setTimeout(() => setScrapeProgress('Searching job websites...'), 2000)
      setTimeout(() => setScrapeProgress('Processing job listings...'), 10000)
      setTimeout(() => setScrapeProgress('Saving to database...'), 30000)
      
      const res = await Api.scrapeActuary(scrapeQuery.trim())
      console.log('Scrape result:', res)
      setScrapeResult(res)
      setScrapeProgress('')
      
      // refresh list after scrape
      await fetchScrapedJobs()
    } catch (err) {
      console.error('Scrape error:', err)
      setScrapeProgress('')
      const errorMessage = err.message || "Scrape failed. Please try again."
      setError(errorMessage)
      // Show alert for immediate feedback, but also set error state for UI
      alert(errorMessage)
    } finally {
      setScrapeLoading(false)
      setScrapeProgress('')
    }
  }

  const hasActiveFilters = searchTerm || filters.location || filters.job_type || filters.company

  // Get unique values for filter dropdowns
  const uniqueLocations = [...new Set(jobs.map(job => job.location).filter(Boolean))]
  const uniqueJobTypes = [...new Set(jobs.map(job => job.job_type).filter(Boolean))]
  const uniqueCompanies = [...new Set(jobs.map(job => job.company).filter(Boolean))]

  if (loading) return <Spinner text="Loading scraped jobs..." />

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}


      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Scrape Section - Prominent placement */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Search className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Scrape New Jobs</h2>
                <p className="text-sm text-gray-600">
                  {scrapeLoading 
                    ? "Scraping in progress... This may take 1-2 minutes." 
                    : "Automatically find and add the latest actuarial positions"
                  }
                </p>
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
                disabled={scrapeLoading}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
              {!scrapeLoading && (
                <p className="text-xs text-gray-500 mt-1">
                  💡 Scraping typically takes 1-2 minutes to complete
                </p>
              )}
            </div>
            <button 
              onClick={handleScrape}
              disabled={scrapeLoading || !scrapeQuery.trim()}
              className={`px-4 p-1 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 ${
                scrapeLoading || !scrapeQuery.trim()
                  ? 'bg-gray-400 cursor-not-allowed text-white' 
                  : 'bg-green-600 hover:bg-green-700 text-white shadow-sm hover:shadow-md'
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
          
          {/* Progress indicator during scraping */}
          {scrapeLoading && scrapeProgress && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent mr-3"></div>
                <p className="text-blue-800 text-sm font-medium">{scrapeProgress}</p>
              </div>
            </div>
          )}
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

        {/* Scrape Error */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
            <div className="flex items-center">
              <X className="h-5 w-5 text-red-600 mr-3" />
              <div>
                <p className="text-red-800 font-medium">
                  Scraping failed
                </p>
                <p className="text-red-700 text-sm">
                  {error}
                </p>
              </div>
              <button
                onClick={() => setError(null)}
                className="ml-auto text-red-400 hover:text-red-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Modern Search and Filters */}
        <div className="mb-8">
          {/* Search Bar */}
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search jobs by title, company, location, or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-12 pr-12 py-4 text-lg border-0 rounded-2xl bg-white shadow-lg ring-1 ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-green-500 focus:bg-white transition-all duration-200"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute inset-y-0 right-0 pr-4 flex items-center"
              >
                <X className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
              </button>
            )}
          </div>

          {/* Filter Toggle and Active Filters */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  showFilters || hasActiveFilters
                    ? 'bg-green-100 text-green-700 border border-green-200'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
                {hasActiveFilters && (
                  <span className="ml-2 bg-green-500 text-white text-xs rounded-full px-2 py-0.5">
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
                  Clear all
                </button>
              )}
            </div>

            <div className="text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg">
              <span className="font-medium text-gray-900">{filteredJobs.length}</span> of {jobs.length} jobs
            </div>
          </div>

          {/* Active Filter Tags */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mb-4">
              {searchTerm && (
                <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  <Search className="h-3 w-3 mr-1" />
                  "{searchTerm}"
                  <button
                    onClick={() => setSearchTerm('')}
                    className="ml-2 hover:bg-green-200 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
              {filters.location && (
                <div className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  <MapPin className="h-3 w-3 mr-1" />
                  {filters.location}
                  <button
                    onClick={() => updateFilter('location', '')}
                    className="ml-2 hover:bg-blue-200 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
              {filters.job_type && (
                <div className="inline-flex items-center bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                  <Tag className="h-3 w-3 mr-1" />
                  {filters.job_type}
                  <button
                    onClick={() => updateFilter('job_type', '')}
                    className="ml-2 hover:bg-purple-200 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
              {filters.company && (
                <div className="inline-flex items-center bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                  <Building2 className="h-3 w-3 mr-1" />
                  {filters.company}
                  <button
                    onClick={() => updateFilter('company', '')}
                    className="ml-2 hover:bg-orange-200 rounded-full p-0.5"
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
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    <MapPin className="h-4 w-4 inline mr-2" />
                    Location
                  </label>
                  <select
                    value={filters.location}
                    onChange={(e) => updateFilter('location', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-gray-50 hover:bg-white transition-colors"
                  >
                    <option value="">All Locations</option>
                    {uniqueLocations.map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    <Tag className="h-4 w-4 inline mr-2" />
                    Job Type
                  </label>
                  <select
                    value={filters.job_type}
                    onChange={(e) => updateFilter('job_type', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-gray-50 hover:bg-white transition-colors"
                  >
                    <option value="">All Types</option>
                    {uniqueJobTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    <Building2 className="h-4 w-4 inline mr-2" />
                    Company
                  </label>
                  <select
                    value={filters.company}
                    onChange={(e) => updateFilter('company', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-gray-50 hover:bg-white transition-colors"
                  >
                    <option value="">All Companies</option>
                    {uniqueCompanies.map(company => (
                      <option key={company} value={company}>{company}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <span className="text-red-800 font-medium">{error}</span>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredJobs.map((job) => (
                <ScrapedJobCard key={job.id} job={job} />
              ))}
            </div>

            {filteredJobs.length === 0 && jobs.length > 0 && (
              <div className="text-center py-16">
                <Search className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">No jobs match your search</h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your search terms or clearing the filters.
                </p>
                <button 
                  onClick={clearFilters}
                  className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {jobs.length === 0 && (
              <div className="text-center py-16">
                <Database className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">No scraped jobs found</h3>
                <p className="text-gray-500 mb-6">
                  Use the scraping feature on the main jobs page to collect new actuarial jobs.
                </p>
                <Link 
                  to="/jobs"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Go to Main Jobs Page
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

function ScrapedJobCard({ job }) {
  return (
    <article className="bg-white rounded-lg shadow-sm border border-green-200 p-6 hover:shadow-lg hover:border-green-300 transition-all duration-200 group">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-gray-900 group-hover:text-green-600 transition-colors duration-200">
          {job.title}
        </h3>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Scraped
        </span>
      </div>
      
      <div className="space-y-2 mb-4">
        {job.company && (
          <div className="flex items-center text-gray-600">
            <Building2 className="h-4 w-4 mr-2 text-gray-400" />
            <span className="font-medium">{job.company}</span>
          </div>
        )}
        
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

        {job.job_id && (
          <div className="flex items-center text-gray-600">
            <Tag className="h-4 w-4 mr-2 text-gray-400" />
            <span className="text-sm">ID: {job.job_id}</span>
          </div>
        )}
      </div>
      
      {job.tags && job.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {job.tags.slice(0, 3).map((t, i) => <TagChip key={i} label={t} variant="success" />)}
          {job.tags.length > 3 && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
              +{job.tags.length - 3} more
            </span>
          )}
        </div>
      )}
      
      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        {job.job_type && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {job.job_type}
          </span>
        )}
        {job.link && (
          <a 
            href={job.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center text-green-600 hover:text-green-700 font-medium text-sm transition-colors"
          >
            View Original
            <ExternalLink className="h-4 w-4 ml-1" />
          </a>
        )}
      </div>
    </article>
  )
}
