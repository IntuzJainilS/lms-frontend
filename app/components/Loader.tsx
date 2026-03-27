import React from 'react'

interface LoaderProps {
  message?: string;
  isOpen: boolean;
}

const Loader: React.FC<LoaderProps> = ({ message = "Loading...", isOpen }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-white/70 backdrop-blur-md">
      <div className="relative flex items-center justify-center">
        <div className="h-20 w-20 animate-spin rounded-full border-4 border-fuchsia-100 border-t-fuchsia-600 shadow-lg"></div>
        
        <div className="absolute animate-bounce text-3xl">
          📖
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-2">
        <p className="text-xl font-bold bg-linear-to-r from-fuchsia-600 to-pink-500 bg-clip-text text-transparent animate-pulse">
          {message}
        </p>
        <span className="text-sm text-gray-500 font-medium">Please wait a moment</span>
      </div>
    </div>
  )
}

export default Loader
