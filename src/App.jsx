import { useState, useEffect, useMemo } from 'react'
import confetti from 'canvas-confetti'
import wallpaper from './assets/wallpaper.jpg'
import dogImg from './assets/dog.webp'
import geminiImg from './assets/Gemini_Generated_Image_slkounslkounslko.png'
import teddyImg from './assets/teddy.png'
import chocolateImg from './assets/chocolate.png'
import promiseImg from './assets/promise.png'
import hugImg from './assets/hug.png'
import kissImg from './assets/kiss.png'
import finalImg from './assets/image.png'

// Floating Hearts Component
const FloatingHearts = ({ count = 15 }) => {
  const hearts = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 8 + Math.random() * 10,
      size: 0.8 + Math.random() * 1.2,
      emoji: ['💕', '💖', '💗', '💝', '💘', '❤️', '🌹', '✨'][Math.floor(Math.random() * 8)]
    }))
  }, [count])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map(heart => (
        <span
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            fontSize: `${heart.size}rem`
          }}
        >
          {heart.emoji}
        </span>
      ))}
    </div>
  )
}

// Premium Card Component
const PremiumCard = ({ children, className = '' }) => (
  <div className={`glass-card rounded-3xl p-8 sm:p-12 animate-fade-in ${className}`}>
    {children}
  </div>
)

// Premium Button Component
const PremiumButton = ({ children, onClick, variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'bg-gradient-to-r from-pink-500 via-rose-500 to-red-500',
    success: 'bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500',
    danger: 'bg-gradient-to-r from-red-500 via-rose-600 to-pink-600',
    purple: 'bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-500',
    gold: 'bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500'
  }

  return (
    <button
      onClick={onClick}
      className={`premium-btn ${variants[variant]} text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  )
}

// Image Frame Component
const ImageFrame = ({ src, alt, className = '' }) => (
  <div className={`image-frame ${className}`}>
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover rounded-xl"
    />
  </div>
)

// Day Screen Layout Component
const DayScreen = ({ 
  day, 
  gradient, 
  accentColor, 
  image, 
  message, 
  subMessage, 
  onNext, 
  nextDay, 
  modalJSX,
  children 
}) => (
  <div className={`min-h-screen ${gradient} animated-gradient flex flex-col items-center justify-center overflow-hidden p-4 sm:p-8 relative`}>
    <FloatingHearts count={20} />
    {modalJSX}
    
    <div className="z-10 flex flex-col items-center max-w-4xl w-full">
      {/* Day Title */}
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 mb-8 sm:mb-12 animate-slide-up">
        <div className="relative">
          <h1 className={`text-7xl sm:text-8xl md:text-9xl font-bold ${accentColor} drop-shadow-2xl`}
              style={{ textShadow: '0 0 40px rgba(255,255,255,0.5)' }}>
            Day {day}
          </h1>
          <div className="absolute -top-4 -right-4 text-4xl heartbeat">✨</div>
        </div>
        
        {onNext && (
          <PremiumButton onClick={onNext} variant="primary" className="mt-4 sm:mt-0">
            Day {nextDay} <span className="text-xl">→</span>
          </PremiumButton>
        )}
      </div>
      
      {/* Image */}
      <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <ImageFrame
          src={image}
          alt={`Day ${day}`}
          className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 glow-pulse"
        />
      </div>
      
      {/* Messages */}
      <div className="mt-8 sm:mt-12 text-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
        <p className="text-xl sm:text-2xl md:text-3xl text-white font-medium px-4 drop-shadow-lg leading-relaxed">
          {message}
        </p>
        {subMessage && (
          <p className="mt-4 text-lg sm:text-xl text-white/90 font-light px-4">
            {subMessage}
          </p>
        )}
      </div>
      
      {children}
    </div>
  </div>
)

function App() {
  const [isHoveringNo, setIsHoveringNo] = useState(false)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [hasHoveredNo, setHasHoveredNo] = useState(false)
  const [saidYes, setSaidYes] = useState(false)

  
  const [currentDay, setCurrentDay] = useState(1)
  const [showModal, setShowModal] = useState(false)
  const [modalAnswer, setModalAnswer] = useState('')
  const [wrongAnswer, setWrongAnswer] = useState(false)
  const [targetDay, setTargetDay] = useState(2)
  const [day7Phase, setDay7Phase] = useState(0)

  // Day 7 celebration effect
  useEffect(() => {
    if (saidYes && currentDay === 7) {
      const duration = 30000
      const end = Date.now() + duration

      const fireConfetti = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#ff0000', '#ff69b4', '#ff1493', '#ffd700', '#ff6347', '#9b59b6']
        })
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#ff0000', '#ff69b4', '#ff1493', '#ffd700', '#ff6347', '#9b59b6']
        })

        if (Date.now() < end) {
          requestAnimationFrame(fireConfetti)
        }
      }
      fireConfetti()

      const timers = [
        setTimeout(() => setDay7Phase(1), 0),
        setTimeout(() => setDay7Phase(2), 4000),
        setTimeout(() => setDay7Phase(3), 8000),
        setTimeout(() => setDay7Phase(4), 12000),
        setTimeout(() => setDay7Phase(5), 16000),
      ]

      return () => timers.forEach(t => clearTimeout(t))
    }
  }, [saidYes, currentDay])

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
      case 6: return "What's my favorite scent of yours?"
      default: return ""
    }
  }

  const getModalEmoji = () => {
    switch (targetDay) {
      case 2: return "🍽️"
      case 3: return "👟"
      case 4: return "🥟"
      case 5: return "💜"
      case 6: return "👃"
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
      case 6:
        isCorrect = answer === 'body smell'
        break
    }
    
    if (isCorrect) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      })
      setShowModal(false)
      setCurrentDay(targetDay)
      setWrongAnswer(false)
    } else {
      setWrongAnswer(true)
    }
  }

  // Premium Modal JSX
  const modalJSX = showModal && (
    <div 
      className="fixed inset-0 flex items-center justify-center z-50 p-4 modal-backdrop"
      style={{ backgroundImage: wrongAnswer ? `url(${dogImg})` : 'none', backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="glass-card rounded-3xl p-8 sm:p-10 max-w-md w-full animate-fade-in">
        <div className="text-center mb-6">
          <span className="text-5xl mb-4 block">{getModalEmoji()}</span>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Question Time!
          </h3>
        </div>
        
        <p className="text-lg sm:text-xl text-white/90 mb-8 text-center leading-relaxed">
          {getModalQuestion()}
        </p>
        
        <input
          type="text"
          value={modalAnswer}
          onChange={(e) => setModalAnswer(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
          placeholder="Type your answer..."
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
          className="w-full px-6 py-4 bg-white/20 border-2 border-white/30 rounded-2xl focus:outline-none focus:border-pink-400 text-white placeholder-white/50 mb-6 text-lg backdrop-blur-sm transition-all duration-300 focus:bg-white/30"
        />
        
        {wrongAnswer && (
          <div className="mb-6 p-4 bg-red-500/30 rounded-2xl border border-red-400/50 animate-fade-in">
            <p className="text-white font-bold text-center text-lg">
              Think harder princess 👑
            </p>
          </div>
        )}
        
        <div className="flex gap-4 justify-center">
          <PremiumButton onClick={checkAnswer} variant="success">
            Submit 💕
          </PremiumButton>
          <button
            onClick={() => { setShowModal(false); setWrongAnswer(false); }}
            className="px-6 py-4 bg-white/10 hover:bg-white/20 text-white rounded-full font-semibold transition-all duration-300 border border-white/20"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )

  // Day 7 - Valentine's Day Celebration
  if (saidYes && currentDay === 7) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-600 via-pink-600 to-purple-700 animated-gradient flex flex-col items-center justify-center overflow-hidden p-4 relative">
        <FloatingHearts count={30} />
        
        <div className="text-center z-10">
          {day7Phase === 1 && (
            <div className="animate-fade-in">
              <div className="text-6xl mb-6 heartbeat">🎉</div>
              <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold text-white mb-6 drop-shadow-2xl">
                Congrats!
              </h1>
              <p className="text-2xl sm:text-3xl text-white/90 font-light">
                You made it till here!
              </p>
            </div>
          )}
          
          {day7Phase === 2 && (
            <div className="animate-fade-in">
              <div className="text-5xl mb-6">🌟</div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
                Or should I say...
              </h1>
              <p className="text-2xl sm:text-4xl text-yellow-300 font-bold animate-pulse">
                Congrats you made a full year with me! 💕
              </p>
            </div>
          )}
          
          {day7Phase === 3 && (
            <div className="animate-fade-in">
              <h1 className="text-7xl sm:text-9xl md:text-[12rem] font-bold text-white drop-shadow-2xl heartbeat"
                  style={{ textShadow: '0 0 60px rgba(255,255,255,0.6)' }}>
                I LOVE YOU
              </h1>
              <p className="text-5xl mt-8">❤️🧡💛💚💙💜</p>
            </div>
          )}
          
          {day7Phase === 4 && (
            <div className="animate-fade-in">
              <div className="text-6xl mb-6 heartbeat">💘</div>
              <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold text-white drop-shadow-2xl mb-6">
                Happy Valentine's Day
              </h1>
              <p className="text-2xl sm:text-3xl text-pink-200 font-light">
                My Love, My Life, My Everything
              </p>
            </div>
          )}
          
          {day7Phase === 5 && (
            <div className="animate-fade-in flex flex-col items-center">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-8 drop-shadow-2xl">
                Day 7 <span className="text-pink-300">Valentine's Day</span> 💝
              </h1>
              <ImageFrame
                src={finalImg}
                alt="Our Love"
                className="w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 glow-pulse"
              />
              <p className="mt-8 text-2xl sm:text-3xl text-white font-medium">
                Forever & Always 💍
              </p>
            </div>
          )}
        </div>
      </div>
    )
  }

  // Day 6
  if (saidYes && currentDay === 6) {
    return (
      <DayScreen
        day={6}
        gradient="bg-gradient-to-br from-rose-400 via-pink-500 to-red-500"
        accentColor="text-white"
        image={kissImg}
        message="💋 If kissing you were a job I would constantly ask for overtime 💋"
        onNext={() => setCurrentDay(7)}
        nextDay={7}
        modalJSX={modalJSX}
      />
    )
  }

  // Day 5
  if (saidYes && currentDay === 5) {
    return (
      <DayScreen
        day={5}
        gradient="bg-gradient-to-br from-violet-400 via-purple-500 to-fuchsia-500"
        accentColor="text-white"
        image={hugImg}
        message="🤗 At some days I only want to be wrapped around your arms 🤗"
        subMessage="And I wish that time could stop ⏰💜"
        onNext={() => openDayModal(6)}
        nextDay={6}
        modalJSX={modalJSX}
      />
    )
  }

  // Day 4
  if (saidYes && currentDay === 4) {
    return (
      <DayScreen
        day={4}
        gradient="bg-gradient-to-br from-teal-400 via-cyan-500 to-emerald-500"
        accentColor="text-white"
        image={promiseImg}
        message="🤞 I promise to protect you from all around 🤞"
        subMessage="And always give you a warm and comforting environment 🏠💕"
        onNext={() => openDayModal(5)}
        nextDay={5}
        modalJSX={modalJSX}
      />
    )
  }

  // Day 3
  if (saidYes && currentDay === 3) {
    return (
      <DayScreen
        day={3}
        gradient="bg-gradient-to-br from-amber-400 via-orange-500 to-red-500"
        accentColor="text-white"
        image={chocolateImg}
        message="🍫 You are more tasty than a melting chocolate 🍫"
        subMessage="You are my favorite dessert 🍨"
        onNext={() => openDayModal(4)}
        nextDay={4}
        modalJSX={modalJSX}
      />
    )
  }

  // Day 2
  if (saidYes && currentDay === 2) {
    return (
      <DayScreen
        day={2}
        gradient="bg-gradient-to-br from-purple-400 via-violet-500 to-indigo-500"
        accentColor="text-white"
        image={teddyImg}
        message="🧸 Wish you could know how jealous the teddy is because of your cuteness 🧸"
        onNext={() => openDayModal(3)}
        nextDay={3}
        modalJSX={modalJSX}
      />
    )
  }

  // Day 1
  if (saidYes) {
    return (
      <DayScreen
        day={1}
        gradient="bg-gradient-to-br from-pink-400 via-rose-500 to-red-500"
        accentColor="text-white"
        image={geminiImg}
        message="💕 The journey begins... 💕"
        subMessage="You are my fking world 🌍"
        onNext={() => openDayModal(2)}
        nextDay={2}
        modalJSX={modalJSX}
      />
    )
  }

  // Landing Page
  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat transition-all duration-500 overflow-hidden p-4 relative"
      style={{ backgroundImage: `url(${isHoveringNo ? dogImg : wallpaper})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
      
      <FloatingHearts count={25} />
      
      {/* Main Card */}
      <div className="z-10 w-full max-w-lg animate-fade-in">
        <PremiumCard className="text-center">
          {/* Header */}
          <div className="mb-8">
            <div className="text-5xl mb-4 heartbeat">💕</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
              Valentine's Day
            </h2>
            <p className="text-white/60 text-sm tracking-widest uppercase">A Special Question</p>
          </div>
          
          {/* Question */}
          <p className="text-xl sm:text-2xl text-white/90 mb-10 leading-relaxed font-light">
            Would <span className="font-bold text-pink-300">Miss Siddhi</span> do{' '}
            <span className="font-bold text-blue-300">Mr. Bhavishya</span>{' '}
            the honor of being his Valentine?
          </p>
          
          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PremiumButton onClick={() => setSaidYes(true)} variant="success">
              Yes 💖
            </PremiumButton>
            
            {!hasHoveredNo && (
              <button 
                onMouseEnter={moveNoButton}
                onTouchStart={moveNoButton}
                className="premium-btn bg-gradient-to-r from-red-500 to-rose-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl"
              >
                <span className="relative z-10">No 💔</span>
              </button>
            )}
          </div>
        </PremiumCard>
      </div>
      
      {/* Floating No Button */}
      {hasHoveredNo && (
        <button 
          onMouseEnter={moveNoButton}
          onTouchStart={moveNoButton}
          className="fixed px-8 py-4 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-full font-semibold text-lg shadow-2xl z-50 premium-btn"
          style={{ 
            left: `calc(50% + ${noButtonPosition.x}px)`,
            top: `calc(50% + ${noButtonPosition.y}px)`,
            transform: 'translate(-50%, -50%)',
            transition: 'left 0.15s ease-out, top 0.15s ease-out'
          }}
        >
          No 💔
        </button>
      )}
    </div>
  )
}

export default App
