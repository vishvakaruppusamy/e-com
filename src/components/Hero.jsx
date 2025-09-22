import React from 'react'
export default function Hero(){
  return (
    <section className="banner-bg rounded-lg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-8 flex items-center justify-between">
        <div className="text-white max-w-xl">
          <h2 className="text-3xl font-bold">Adas Men Running Sneakers</h2>
          <p className="mt-2 text-sm opacity-90">Performance and design. Token right to the edge.</p>
          <button className="mt-4 px-4 py-2 bg-white text-slate-800 rounded">Shop Now</button>
        </div>
        <div className="w-48 h-40">
          <img src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR8z45zcsj5FtUCSDTSs06BLQV201pgK5KUUcRaTzFrIxiaFz59LyQwKM72KmSqeWWAhLFUCLtzICZd0RIkGnMgqAd1XKQ3NqtUjeehZwdQY-vJbApZGIHpVg" alt="hero" className="object-contain w-full h-full"/>
        </div>
      </div>
    </section>
  )
}
