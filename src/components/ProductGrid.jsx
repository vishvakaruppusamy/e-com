import React from 'react'
import ProductCard from './ProductCard'
export default function ProductGrid({items, chosenColor}){
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {items.map(i=> <ProductCard key={i.id} product={i} chosenColor={chosenColor}/>) }
    </div>
  )
}
