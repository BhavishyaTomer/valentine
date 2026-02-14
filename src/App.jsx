import { useState } from 'react'
import wallpaper from './assets/wallpaper.jpg'
import dogImg from './assets/dog.webp'
import geminiImg from './assets/Gemini_Generated_Image_slkounslkounslko.png'
import teddyImg from './assets/teddy.png'
import chocolateImg from './assets/chocolate.png'
import promiseImg from './assets/promise.png'
import hugImg from './assets/hug.png'

function App() {
  const [isHoveringNo, setIsHoveringNo] = useState(false)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [hasHoveredNo, setHasHoveredNo] = useState(false)
  const [saidYes, setSaidYes] = useState(false)

  
  // Day navigation
  const [currentDay, setCurrentDay] = useState(1)
  const [showModal, setShowModal] = useState(false)
  const [modalAnswer, setModalAnswer] = useState('')
  const [wrongAnswer, setWrongAnswer] = useState(false)
  const [targetDay, setTargetDay] = useState(2)

  const moveNoButton = () => {
    setHasHoveredNo(true)
    setIsHoveringNo(true)
    const maxX = Math.min(window.innerWidth - 120, window.innerWidth * 0.8)
    const maxY = Math.min(window.innerHeight - 60, window.innerHeight * 0.8)
    const x = Math.random() * maxX - maxX / 2
    const y = Math.random() * maxY - maxY / 2
    setNoButtonPosition({ x, y })
  }

  const openDayModal = (day) => {
    setTargetDay(day)
    setShowModal(true)
    setModalAnswer('')
    setWrongAnswer(false)
  }

  const getModalQuestion = () => {
    switch (targetDay) {
      case 2: return "What's Miss Siddhi's favorite Dosa place?"
      case 3: return "What's Mr. Bhavishya's Shoe size?"
      case 4: return "What's that place of which we love the food but we never went?"
      case 5: return "What's my favorite color bra that you have?"
      default: return ""
    }
  }

  const getModalEmoji = () => {
    switch (targetDay) {
      case 2: return "🍽️"
      case 3: return "👟"
      case 4: return "🥟"
      case 5: return "💜"
      default: return "❓"
    }
  }

  const checkAnswer = () => {
    const answer = modalAnswer.toLowerCase().trim()
    let isCorrect = false
    
    switch (targetDay) {
      case 2:
        isCorrect = answer === 'karnatic'
        break
      case 3:
        isCorrect = modalAnswer.trim() === '10'
        break
      case 4:
        isCorrect = answer === 'madam momos'
        break
      case 5:
        isCorrect = answer === 'voilet' || answer === 'violet'
        break
    }
    
    if (isCorrect) {
      setShowModal(false)
      setCurrentDay(targetDay)
      setWrongAnswer(false)
    } else {
      setWrongAnswer(true)
    }
  }

  // Inline Modal JSX
  const modalJSX = showModal && (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 bg-cover bg-center p-4"
      style={{ backgroundImage: wrongAnswer ? `url(${dogImg})` : 'none' }}
    >
      <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl">
        <h3 className="text-xl sm:text-2xl font-bold text-pink-600 mb-4">
          {getModalEmoji()} Question Time!
        </h3>
        <p className="text-base sm:text-lg text-gray-700 mb-6">
          {getModalQuestion()}
        </p>
        <input
          type="text"
          value={modalAnswer}
          onChange={(e) => setModalAnswer(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
          placeholder="Enter your answer..."
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          className="w-full px-4 py-3 border-2 border-pink-300 rounded-lg focus:outline-none focus:border-pink-500 text-gray-800 mb-4 text-base"
        />
        {wrongAnswer && (
          <p className="text-red-500 font-bold mb-4 text-center animate-pulse">
            Think harder princess 👑
          </p>
        )}
        <div className="flex gap-3 sm:gap-4 justify-center">
          <button
            onClick={checkAnswer}
            className="px-4 sm:px-6 py-2 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white rounded-full font-semibold transition-all text-sm sm:text-base"
          >
            Submit 💕
          </button>
          <button
            onClick={() => { setShowModal(false); setWrongAnswer(false); }}
            className="px-4 sm:px-6 py-2 bg-gray-400 hover:bg-gray-500 active:bg-gray-600 text-white rounded-full font-semibold transition-all text-sm sm:text-base"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )

  // Day 5 Screen
  if (saidYes && currentDay === 5) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-violet-200 via-purple-300 to-fuchsia-300 flex flex-col items-center justify-center overflow-hidden p-4">
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6 sm:mb-8">
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold text-violet-700 animate-pulse drop-shadow-lg">
            Day 5
          </h1>
        </div>
        
        <img 
          src={hugImg} 
          alt="Hug" 
          className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 object-cover rounded-2xl shadow-2xl"
        />
        
        <p className="mt-6 sm:mt-8 text-lg sm:text-2xl text-violet-800 font-semibold text-center px-4">
          🤗 At some days I only want to be wrapped around your arms 🤗
        </p>
        <p className="mt-3 sm:mt-4 text-base sm:text-xl text-violet-700 font-bold text-center px-4">
          And I wish that time could stop ⏰💜
        </p>
      </div>
    )
  }

  // Day 4 Screen
  if (saidYes && currentDay === 4) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-100 via-teal-200 to-cyan-300 flex flex-col items-center justify-center overflow-hidden p-4">
        {modalJSX}
        
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6 sm:mb-8">
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold text-teal-700 animate-pulse drop-shadow-lg">
            Day 4
          </h1>
          <button
            onClick={() => openDayModal(5)}
            className="px-4 sm:px-6 py-2 sm:py-3 bg-teal-500 hover:bg-teal-600 active:bg-teal-700 text-white rounded-full font-semibold text-base sm:text-lg transition-all hover:scale-105 shadow-lg"
          >
            Go to Day 5 →
          </button>
        </div>
        
        <img 
          src={promiseImg} 
          alt="Promise" 
          className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 object-cover rounded-2xl shadow-2xl"
        />
        
        <p className="mt-6 sm:mt-8 text-lg sm:text-2xl text-teal-800 font-semibold text-center px-4">
          🤞 I promise to protect you from all around 🤞
        </p>
        <p className="mt-3 sm:mt-4 text-base sm:text-xl text-teal-700 font-bold text-center px-4">
          And always give you a warm and comforting environment 🏠💕
        </p>
      </div>
    )
  }

  // Day 3 Screen
  if (saidYes && currentDay === 3) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-100 via-amber-200 to-orange-300 flex flex-col items-center justify-center overflow-hidden p-4">
        {modalJSX}
        
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6 sm:mb-8">
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold text-amber-700 animate-pulse drop-shadow-lg">
            Day 3
          </h1>
          <button
            onClick={() => openDayModal(4)}
            className="px-4 sm:px-6 py-2 sm:py-3 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white rounded-full font-semibold text-base sm:text-lg transition-all hover:scale-105 shadow-lg"
          >
            Go to Day 4 →
          </button>
        </div>
        
        <img 
          src={chocolateImg} 
          alt="Chocolate" 
          className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 object-cover rounded-2xl shadow-2xl"
        />
        
        <p className="mt-6 sm:mt-8 text-lg sm:text-2xl text-amber-800 font-semibold text-center px-4">
          🍫 You are more tasty than a melting chocolate 🍫
        </p>
        <p className="mt-3 sm:mt-4 text-base sm:text-xl text-amber-700 font-bold">
          You are my favorite dessert 🍨
        </p>
      </div>
    )
  }

  // Day 2 Screen
  if (saidYes && currentDay === 2) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-200 via-purple-300 to-pink-300 flex flex-col items-center justify-center overflow-hidden p-4">
        {modalJSX}
        
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6 sm:mb-8">
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold text-purple-600 animate-pulse drop-shadow-lg">
            Day 2
          </h1>
          <button
            onClick={() => openDayModal(3)}
            className="px-4 sm:px-6 py-2 sm:py-3 bg-purple-500 hover:bg-purple-600 active:bg-purple-700 text-white rounded-full font-semibold text-base sm:text-lg transition-all hover:scale-105 shadow-lg"
          >
            Go to Day 3 →
          </button>
        </div>
        
        <img 
          src={teddyImg} 
          alt="Teddy" 
          className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 object-cover rounded-2xl shadow-2xl"
        />
        
        <p className="mt-6 sm:mt-8 text-lg sm:text-2xl text-purple-800 font-semibold text-center px-4">
          🧸 Wish you could know how jealous the teddy is because of your cuteness 🧸
        </p>
      </div>
    )
  }

  // Day 1 Screen
  if (saidYes) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-200 via-pink-300 to-red-300 flex flex-col items-center justify-center overflow-hidden p-4">
        {modalJSX}
        
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6 sm:mb-8">
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold text-red-600 animate-pulse drop-shadow-lg">
            Day 1
          </h1>
          <button
            onClick={() => openDayModal(2)}
            className="px-4 sm:px-6 py-2 sm:py-3 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white rounded-full font-semibold text-base sm:text-lg transition-all hover:scale-105 shadow-lg"
          >
            Go to Day 2 →
          </button>
        </div>
        
        <img 
          src={geminiImg} 
          alt="Gemini" 
          className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 object-cover rounded-2xl shadow-2xl"
        />
        
        <p className="mt-6 sm:mt-8 text-lg sm:text-2xl text-red-700 font-semibold animate-bounce">
          💕 The journey begins... 💕
        </p>
        <p className="mt-3 sm:mt-4 text-base sm:text-xl text-red-600 font-bold">
          You are my fking world 🌍
        </p>
      </div>
    )
  }

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center text-white bg-cover bg-center bg-no-repeat transition-all duration-300 overflow-hidden p-4"
      style={{ backgroundImage: `url(${isHoveringNo ? dogImg : wallpaper})` }}
    >
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-10 shadow-2xl text-center max-w-md w-full">
        <h2 className="text-2xl sm:text-3xl font-bold text-pink-600 mb-4 sm:mb-6">
          💕 Valentine's Day 💕
        </h2>
        <p className="text-lg sm:text-xl text-gray-800 mb-6 sm:mb-8">
          Would <span className="font-bold text-pink-500">Miss Siddhi</span> do <span className="font-bold text-blue-500">Mr. Bhavishya</span> the honor of being his Valentine?
        </p>
        <div className="flex gap-3 sm:gap-4 justify-center">
          <button 
            onClick={() => setSaidYes(true)}
            className="px-6 sm:px-8 py-2 sm:py-3 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white rounded-full font-semibold text-base sm:text-lg transition-all hover:scale-105 shadow-lg"
          >
            Yes 💖
          </button>
          {!hasHoveredNo && (
            <button 
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
              className="px-6 sm:px-8 py-2 sm:py-3 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white rounded-full font-semibold text-base sm:text-lg transition-all hover:scale-105 shadow-lg"
            >
              No 💔
            </button>
          )}
        </div>
      </div>
      
      {hasHoveredNo && (
        <button 
          onMouseEnter={moveNoButton}
          onTouchStart={moveNoButton}
          className="fixed px-6 sm:px-8 py-2 sm:py-3 bg-red-500 text-white rounded-full font-semibold text-base sm:text-lg shadow-lg z-50"
          style={{ 
            left: `calc(50% + ${noButtonPosition.x}px)`,
            top: `calc(50% + ${noButtonPosition.y}px)`,
            transform: 'translate(-50%, -50%)',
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
