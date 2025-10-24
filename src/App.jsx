
import { useState } from 'react'
import './App.css'
import AboutWidget from './components/AboutWidget'
import GalleryWidget from './components/GalleryWidget'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="min-h-screen bg-[#1E1E1E] flex justify-center items-center text-white">
      
      <div className="hidden md:block w-1/2"></div>

     
      <div className="w-full md:w-1/2 flex flex-col gap-8 p-8">
        <AboutWidget/>
        <GalleryWidget/>
      </div>
    </div>
    </>
  )
}

export default App
