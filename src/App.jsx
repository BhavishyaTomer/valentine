import { useState } from 'react'
import wallpaper from './assets/wallpaper.jpg'
import dogImg from './assets/dog.webp'
import geminiImg from './assets/Gemini_Generated_Image_slkounslkounslko.png'

function App() {
  const [isHoveringNo, setIsHoveringNo] = useState(false)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [hasHoveredNo, setHasHoveredNo] = useState(false)
  const [saidYes, setSaidYes] = useState(false)

  const moveNoButton = () => {
    setHasHoveredNo(true)
    setIsHoveringNo(true)
    // Random position within viewport
    const x = Math.random() * (window.innerWidth - 150) - window.innerWidth / 2 + 75
    const y = Math.random() * (window.innerHeight - 60) - window.innerHeight / 2 + 30
    setNoButtonPosition({ x, y })
  }

  if (saidYes) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-200 via-pink-300 to-red-300 flex flex-col items-center justify-center overflow-hidden">
        <h1 className="text-8xl md:text-9xl font-bold text-red-600 mb-8 animate-pulse drop-shadow-lg">
          Day 1
        </h1>
        
        <img 
          src={geminiImg} 
          alt="Gemini" 
          className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-2xl shadow-2xl"
        />
        
        <p className="mt-8 text-2xl text-red-700 font-semibold animate-bounce">
          💕 The journey begins... 💕
        </p>
        <p className="mt-4 text-xl text-red-600 font-bold">
          You are my fking world 
        </p>
      </div>
    )
  }

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center text-white bg-cover bg-center bg-no-repeat transition-all duration-300 overflow-hidden"
      style={{ backgroundImage: `url(${isHoveringNo ? dogImg : wallpaper})` }}
    >
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-10 shadow-2xl text-center max-w-md">
        <h2 className="text-3xl font-bold text-pink-600 mb-6">
          💕 Valentine's Day 💕
        </h2>
        <p className="text-xl text-gray-800 mb-8">
          Would <span className="font-bold text-pink-500">Miss Siddhi</span> do <span className="font-bold text-blue-500">Mr. Bhavishya</span> the honor of being his Valentine?
        </p>
        <div className="flex gap-4 justify-center">
          <button 
            onClick={() => setSaidYes(true)}
            className="px-8 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full font-semibold text-lg transition-all hover:scale-105 shadow-lg"
          >
            Yes 💖
          </button>
          {!hasHoveredNo && (
            <button 
              onMouseEnter={moveNoButton}
              className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white rounded-full font-semibold text-lg transition-all hover:scale-105 shadow-lg"
            >
              No 💔
            </button>
          )}
        </div>
      </div>
      
      {hasHoveredNo && (
        <button 
          onMouseEnter={moveNoButton}
          className="fixed px-8 py-3 bg-red-500 text-white rounded-full font-semibold text-lg shadow-lg z-50"
          style={{ 
            left: `calc(50% + ${noButtonPosition.x}px)`,
            top: `calc(50% + ${noButtonPosition.y}px)`,
            transition: 'left 0.1s, top 0.1s'
          }}
        >
          No 💔
        </button>
      )}
    </div>
  )
}

export default App
