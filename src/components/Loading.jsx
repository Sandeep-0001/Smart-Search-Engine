import React from 'react'

const Loading = ({ label = 'Loading results…' }) => {
  return (
    <div className="app-container flex min-h-[60vh] items-center justify-center py-16">
      <div className="app-surface w-full max-w-md p-6">
        <div className="flex items-center gap-4">
          <div className="relative h-10 w-10">
            <div className="absolute inset-0 rounded-full border-2 border-gray-200 dark:border-gray-800" />
            <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-blue-600 border-r-sky-500 dark:border-t-blue-400 dark:border-r-sky-300" />
          </div>

          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{label}</p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">This can take a moment.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Loading
