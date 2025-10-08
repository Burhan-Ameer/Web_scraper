import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ page, perPage, count, onPageChange, onPerPageChange }) {
  const totalPages = Math.ceil(count / perPage)
  
  const handlePrevious = () => {
    if (page > 1) {
      onPageChange(page - 1)
    }
  }
  
  const handleNext = () => {
    if (page < totalPages) {
      onPageChange(page + 1)
    }
  }
  
  const handlePageClick = (pageNumber) => {
    onPageChange(pageNumber)
  }
  
  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      const start = Math.max(1, page - 2)
      const end = Math.min(totalPages, start + maxVisible - 1)
      
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
    }
    
    return pages
  }
  
  if (totalPages <= 1) return null
  
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm px-4 py-3 sm:px-6">
      <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
        <div className="text-sm text-gray-700">
          Showing <span className="font-semibold">{(page - 1) * perPage + 1}</span> to{' '}
          <span className="font-semibold">{Math.min(page * perPage, count)}</span> of{' '}
          <span className="font-semibold">{count}</span> results
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm text-gray-700 font-medium">Show:</label>
            <select 
              value={perPage} 
              onChange={(e) => onPerPageChange(Number(e.target.value))}
              className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-1">
            <button 
              onClick={handlePrevious} 
              disabled={page === 1}
              className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                page === 1 
                  ? 'text-gray-400 cursor-not-allowed' 
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </button>
            
            <div className="flex space-x-1">
              {getPageNumbers().map(pageNumber => (
                <button
                  key={pageNumber}
                  onClick={() => handlePageClick(pageNumber)}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    page === pageNumber 
                      ? 'bg-blue-600 text-white shadow-sm' 
                      : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {pageNumber}
                </button>
              ))}
            </div>
            
            <button 
              onClick={handleNext} 
              disabled={page === totalPages}
              className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                page === totalPages 
                  ? 'text-gray-400 cursor-not-allowed' 
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}