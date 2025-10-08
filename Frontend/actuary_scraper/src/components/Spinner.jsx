import React from 'react'
import { Loader2 } from 'lucide-react'

export default function Spinner({ size = 'default', text = 'Loading...' }) {
  const sizeClasses = {
    small: 'h-4 w-4',
    default: 'h-8 w-8',
    large: 'h-12 w-12'
  }

  return (
    <div className="flex items-center justify-center py-12">
      <div className="flex items-center space-x-3">
        <Loader2 className={`animate-spin text-blue-600 ${sizeClasses[size]}`} />
        <span className="text-lg text-gray-600 font-medium">{text}</span>
      </div>
    </div>
  )
}
