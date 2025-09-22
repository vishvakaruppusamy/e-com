import React from 'react'
export default function Sidebar({categories, colors, filters, onFilterChange}){
  return (
    <aside className="w-72 p-4 bg-white rounded-md border">
      <div className="mb-4">
        <h4 className="font-semibold text-sm text-slate-700 mb-3">Categories</h4>
        <ul className="text-sm text-slate-600">
          {categories.map(c=> (
            <li key={c} className="flex justify-between py-2 border-b last:border-b-0"><label className="flex gap-2 items-center"><input type="checkbox" checked={filters.categories.includes(c)} onChange={(e)=>onFilterChange('category',c,e.target.checked)}/> <span>{c}</span></label> <span className="text-xs text-slate-400">99</span></li>
          ))}
        </ul>
      </div>
      <div className="mb-4">
        <h4 className="font-semibold text-sm text-slate-700 mb-3">Price</h4>
        <div className="text-sm text-slate-600">Range: $50 - $500</div>
        <input type="range" min="50" max="500" className="w-full mt-2"/>
      </div>
      <div className="mb-4">
        <h4 className="font-semibold text-sm text-slate-700 mb-3">Color</h4>
        <div className="flex gap-2 items-center">
          {colors.map(col=> <button key={col} onClick={()=>onFilterChange('color',col)} style={{backgroundColor:col}} className="w-7 h-7 rounded-full border" aria-label={col}></button>)}
        </div>
      </div>
      <div>
        <h4 className="font-semibold text-sm text-slate-700 mb-3">Brand</h4>
        <ul className="text-sm text-slate-600 space-y-2"><li>Nike</li><li>Adidas</li><li>Vans</li><li>All Stars</li></ul>
      </div>
    </aside>
  )
}
