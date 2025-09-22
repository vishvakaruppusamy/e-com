import React from 'react'
export default function Pagination({page,total,onPageChange}){
  const pages = Array.from({length:total},(_,i)=>i+1)
  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button onClick={()=>onPageChange(Math.max(1,page-1))} className="px-3 py-1 border rounded">Prev</button>
      {pages.map(p=> <button key={p} onClick={()=>onPageChange(p)} className={`px-3 py-1 border rounded ${p===page? 'bg-sky-600 text-white':''}`}>{p}</button>)}
      <button onClick={()=>onPageChange(Math.min(total,page+1))} className="px-3 py-1 border rounded">Next</button>
    </div>
  )
}
