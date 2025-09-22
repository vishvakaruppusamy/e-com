import React from 'react'
export default function Navbar(){
  return (
    <header className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-bold text-slate-800">E-Comm</div>
          <nav className="hidden lg:flex gap-6 text-sm text-slate-600">
            <a className="hover:text-slate-900">HOME</a>
            <a className="hover:text-slate-900">BAG</a>
            <a className="hover:text-slate-900">SNEAKERS</a>
            <a className="hover:text-slate-900">BELT</a>
            <a className="hover:text-slate-900">CONTACT</a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-slate-600 hidden md:block">Items  •  $0.00</div>
          <button className="px-3 py-2 border rounded-md text-sm">Sign in</button>
        </div>
      </div>
    </header>
  )
}
