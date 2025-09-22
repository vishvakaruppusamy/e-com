import React from 'react'
export default function Rating({value,count}){
  return (<div className="flex items-center gap-2 text-xs text-slate-600"> <div className="text-yellow-500">★</div> <div>{value} <span className="text-slate-400">({count})</span></div></div>)
}
