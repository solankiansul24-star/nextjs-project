import React from 'react'

export const Footer = () => {
  return (
    <footer className="border-t border-neutral-800 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-gray-400 flex justify-between">

        <p>© 2026 VideoCard</p>

        <div className="flex gap-6">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>

      </div>
    </footer>
  )
}
