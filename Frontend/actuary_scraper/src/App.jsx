import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { Briefcase, Plus, Database } from 'lucide-react'
import JobsList from './pages/JobsList'
import JobDetail from './pages/JobDetail'
import JobForm from './pages/JobForm'
import ScrapedJobs from './pages/ScrapedJobs'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
              <Briefcase className="h-8 w-8 text-blue-600" />
              <span>Actuary Jobs</span>
            </Link>
            <nav className="flex items-center space-x-4">
              <Link 
                to="/scraped-jobs" 
                className="inline-flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md font-medium transition-colors duration-200"
              >
                <Database className="h-4 w-4 mr-2" />
                Scraped Jobs
              </Link>
              <Link 
                to="/jobs/new" 
                className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors duration-200 shadow-sm hover:shadow-md"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Job
              </Link>
            </nav>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<JobsList />} />
          <Route path="/jobs/new" element={<JobForm />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/jobs/:id/edit" element={<JobForm editMode />} />
          <Route path="/scraped-jobs" element={<ScrapedJobs />} />
        </Routes>
      </main>
    </div>
  )
}
