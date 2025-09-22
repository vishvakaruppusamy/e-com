import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Sidebar from './components/Sidebar'
import ProductGrid from './components/ProductGrid'
import Pagination from './components/Pagination'
import Footer from './components/Footer'
import productsData from './data/products'

export default function App(){
  const [filters, setFilters] = React.useState({categories:[], color:null})
  const [sort, setSort] = React.useState('popular')
  const [page, setPage] = React.useState(1)
  const per = 9

  const categories = Array.from(new Set(productsData.map(p=>p.category)))
  const colors = Array.from(new Set(productsData.flatMap(p=>p.colors)))

  function onFilterChange(type, value, checked){
    setFilters(prev=>{
      if(type==='category'){
        const next = {...prev}
        if(checked) next.categories = [...new Set([...next.categories, value])]
        else next.categories = next.categories.filter(c=>c!==value)
        return next
      }
      if(type==='color'){
        return {...prev, color: prev.color===value? null : value}
      }
      return prev
    })
  }

  let visible = productsData.filter(p=>{
    if(filters.categories.length && !filters.categories.includes(p.category)) return false
    if(filters.color && !p.colors.includes(filters.color)) return false
    return true
  })

  if(sort==='price_asc') visible = visible.slice().sort((a,b)=> (a.discountPrice||a.price) - (b.discountPrice||b.price))
  else if(sort==='price_desc') visible = visible.slice().sort((a,b)=> (b.discountPrice||b.price) - (a.discountPrice||a.price))
  else visible = visible.slice().sort((a,b)=> b.ratingValue - a.ratingValue)

  const totalPages = Math.max(1, Math.ceil(visible.length / per))
  const items = visible.slice((page-1)*per, (page-1)*per + per)

  React.useEffect(()=> setPage(1), [filters, sort])

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-6 w-full">
        <Hero />
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          <Sidebar categories={categories} colors={colors} filters={filters} onFilterChange={onFilterChange} />
          <section>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold">Products</h1>
                <div className="text-sm text-slate-600">{visible.length} products found</div>
              </div>
              <div className="flex items-center gap-3">
                <select value={sort} onChange={(e)=>setSort(e.target.value)} className="px-3 py-2 border rounded">
                  <option value="popular">Popularity</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
                <div className="hidden md:flex items-center gap-2 text-sm text-slate-600">View: <button className="px-2 py-1 border rounded">Grid</button><button className="px-2 py-1 border rounded">List</button></div>
              </div>
            </div>

            <ProductGrid items={items} chosenColor={filters.color} />
            <Pagination page={page} total={totalPages} onPageChange={setPage} />
          </section>
        </div>
      </main>
      <Footer />  
    </div>
  )
}
