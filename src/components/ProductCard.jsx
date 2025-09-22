import React from 'react'
import Rating from './Rating'
export default function ProductCard({product, chosenColor}){
  const bg = chosenColor ? chosenColor : '#ffffff'
  return (
    <article className="bg-white rounded shadow hover:shadow-lg overflow-hidden">
      <div className="relative" style={{background:bg}}>
        <img src={product.imageUrl} alt={product.name} className="w-full h-44 object-cover"/>
        {product.isHot && <span className="absolute top-3 left-3 bg-pink-500 text-white px-2 py-0.5 text-xs rounded">HOT</span>}
        <div className="absolute top-3 right-3 flex gap-2"><button className="bg-white/80 rounded-full w-8 h-8">♥</button></div>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-sm">{product.name}</h3>
        <div className="mt-2 flex items-center gap-2">
          {product.discountPrice ? (<><div className="text-sky-600 font-bold">${product.discountPrice}</div><div className="text-xs text-slate-400 line-through">${product.price}</div><div className="text-xs text-green-600">{product.discountPercent}% off</div></>) : (<div className="font-bold">${product.price}</div>)}
        </div>
        <div className="mt-3"><Rating value={product.ratingValue} count={product.ratingCount}/></div>
      </div>
    </article>
  )
}
