import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [stage, setStage] = useState('landing') // landing, game, proposal, celebration, final
  const [textIndex, setTextIndex] = useState(0)
  const [showButton, setShowButton] = useState(false)
  const [fadeOut, setFadeOut] = useState(false)

  // Landing page text animation
  useEffect(() => {
    if (stage === 'landing') {
      const timers = [
        setTimeout(() => setTextIndex(1), 1500),
        setTimeout(() => setTextIndex(2), 3500),
        setTimeout(() => setTextIndex(3), 5500),
        setTimeout(() => setShowButton(true), 7000),
      ]
      return () => timers.forEach(clearTimeout)
    }
  }, [stage])

  const changeStage = (newStage) => {
    setFadeOut(true)
    setTimeout(() => {
      setStage(newStage)
      setFadeOut(false)
    }, 500)
  }

  return (
    <div className="app">
      <FloatingHearts />
      <FloatingSparkles />
      
      <div className={`stage-container ${fadeOut ? 'fade-out' : 'fade-in'}`}>
        {stage === 'landing' && (
          <LandingPage 
            textIndex={textIndex} 
            showButton={showButton}
            onStart={() => changeStage('game')}
          />
        )}
        
        {stage === 'game' && (
          <MemoryGame onComplete={() => changeStage('proposal')} />
        )}
        
        {stage === 'proposal' && (
          <ProposalPage onYes={() => changeStage('celebration')} />
        )}
        
        {stage === 'celebration' && (
          <CelebrationPage 
            onPlayAgain={() => changeStage('game')}
            onProposalAgain={() => changeStage('proposal')}
            onShowFinal={() => changeStage('final')}
          />
        )}
        
        {stage === 'final' && (
          <FinalMessage onClose={() => changeStage('celebration')} />
        )}
      </div>
    </div>
  )
}

// SVG Heart Icon Component
function HeartIcon({ className = "", size = 24 }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
  )
}

// Floating Hearts Background
function FloatingHearts() {
  const hearts = Array.from({ length: 15 }, (_, i) => i)
  
  return (
    <div className="floating-hearts">
      {hearts.map(i => (
        <div 
          key={i} 
          className="heart" 
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${8 + Math.random() * 4}s`,
            '--size': `${20 + Math.random() * 20}px`,
            opacity: 0.3 + Math.random() * 0.3
          }}
        >
          <HeartIcon size={20 + Math.random() * 20} />
        </div>
      ))}
    </div>
  )
}

// Sparkle Icon Component
function SparkleIcon({ className = "", size = 16 }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/>
    </svg>
  )
}

// Floating Sparkles Background
function FloatingSparkles() {
  const sparkles = Array.from({ length: 20 }, (_, i) => i)
  
  return (
    <div className="floating-sparkles">
      {sparkles.map(i => (
        <div 
          key={i} 
          className="sparkle" 
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 2}s`
          }}
        >
          <SparkleIcon size={12 + Math.random() * 8} />
        </div>
      ))}
    </div>
  )
}

// Typewriter Text Component
function TypewriterText({ text, speed = 50, onComplete, className = "" }) {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, speed)
      return () => clearTimeout(timeout)
    } else if (onComplete) {
      onComplete()
    }
  }, [currentIndex, text, speed, onComplete])

  return <span className={className}>{displayText}</span>
}

// Landing Page Component
function LandingPage({ textIndex, showButton, onStart }) {
  const [showTypewriter1, setShowTypewriter1] = useState(false)
  const [showTypewriter2, setShowTypewriter2] = useState(false)
  const [showTypewriter3, setShowTypewriter3] = useState(false)

  useEffect(() => {
    if (textIndex >= 1) setShowTypewriter1(true)
    if (textIndex >= 2) setTimeout(() => setShowTypewriter2(true), 300)
    if (textIndex >= 3) setTimeout(() => setShowTypewriter3(true), 300)
  }, [textIndex])

  return (
    <div className="landing-page">
      <div className="intro-text">
        {textIndex >= 1 && (
          <h1 className="smooth-slide-up">
            {showTypewriter1 && (
              <TypewriterText text="Hiii Mamma" speed={80} />
            )}
          </h1>
        )}
        {textIndex >= 2 && (
          <h2 className="smooth-slide-up delay-1">
            {showTypewriter2 && (
              <TypewriterText text="Ready for a tiny love challenge?" speed={50} />
            )}
          </h2>
        )}
        {textIndex >= 3 && (
          <h3 className="smooth-slide-up delay-2">
            {showTypewriter3 && (
              <TypewriterText text="Only my cutest girl can unlock what's inside" speed={45} />
            )}
          </h3>
        )}
      </div>
      
      {showButton && (
        <button className="glow-button smooth-pop-in" onClick={onStart}>
          <HeartIcon size={20} className="button-icon" />
          Start the Love Game
        </button>
      )}
    </div>
  )
}

// Memory Game Component
function MemoryGame({ onComplete }) {
  const cardPairs = [
    'Mamma', 'Kusu', 'Muddu', 'Baby', 
    'Cutie', 'Love', 'Mine', 'Princess'
  ]
  
  const [cards, setCards] = useState([])
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [message, setMessage] = useState('')
  const [showWin, setShowWin] = useState(false)
  const [startTime, setStartTime] = useState(null)
  const [endTime, setEndTime] = useState(null)
  const [usedMessages, setUsedMessages] = useState([])
  const [messageQueue, setMessageQueue] = useState([])

  const matchMessages = [
    "Why are you being this cute while playing",
    "Okay stop, you are making me fall harder",
    "This game was supposed to be easy, not this adorable",
    "I swear you look extra cute right now",
    "Are you blushing or is it just me",
    "Every move you make is distracting me",
    "How are you this perfect and still mine",
    "I should stop the game and kiss you instead",
    "You are winning the game and my heart",
    "Please slow down, my heart cant handle this",
    "I love how focused you look right now",
    "This is unfair, you are too cute to compete with",
    "I know that smile, dont deny it",
    "You are enjoying this way too much and I love it",
    "Okay, you definitely know you are cute"
  ]

  const specialMessages = [
    "Almost there… my heart is getting nervous",
    "Last few moves… dont make me blush more",
    "Careful now, something special is waiting"
  ]

  useEffect(() => {
    const shuffled = [...cardPairs, ...cardPairs]
      .sort(() => Math.random() - 0.5)
      .map((text, index) => ({ id: index, text, matched: false }))
    setCards(shuffled)
    setStartTime(Date.now())
    
    // Initialize shuffled message queue
    const shuffledMessages = [...matchMessages].sort(() => Math.random() - 0.5)
    setMessageQueue(shuffledMessages)
  }, [])

  useEffect(() => {
    if (matched.length === cardPairs.length && matched.length > 0) {
      setEndTime(Date.now())
      setTimeout(() => setShowWin(true), 500)
    }
  }, [matched])

  const handleCardClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(cards[index].text)) {
      return
    }

    const newFlipped = [...flipped, index]
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped
      if (cards[first].text === cards[second].text) {
        const newMatched = [...matched, cards[first].text]
        setMatched(newMatched)
        
        // Select message intelligently (no repeats)
        let selectedMessage
        const matchesRemaining = cardPairs.length - newMatched.length
        
        // Special messages for last 2 matches
        if (matchesRemaining <= 2 && matchesRemaining > 0) {
          selectedMessage = specialMessages[Math.floor(Math.random() * specialMessages.length)]
        } else {
          // Get next message from queue
          if (messageQueue.length === 0) {
            // Reshuffle when all messages used
            const reshuffled = [...matchMessages].sort(() => Math.random() - 0.5)
            setMessageQueue(reshuffled)
            selectedMessage = reshuffled[0]
            setMessageQueue(reshuffled.slice(1))
          } else {
            selectedMessage = messageQueue[0]
            setMessageQueue(messageQueue.slice(1))
          }
        }
        
        setMessage(selectedMessage)
        setTimeout(() => setMessage(''), 2500)
        setFlipped([])
      } else {
        setTimeout(() => setFlipped([]), 1000)
      }
    }
  }

  if (showWin) {
    const timeTaken = endTime && startTime ? Math.floor((endTime - startTime) / 1000) : 0
    
    return (
      <WinScreen timeTaken={timeTaken} onComplete={onComplete} />
    )
  }

  return (
    <div className="memory-game">
      <h2 className="game-title">Match the Love Cards</h2>
      <div className="game-progress">
        <p className="progress-text">Matched: {matched.length} / {cardPairs.length}</p>
      </div>
      <div className="cards-grid">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className={`card ${flipped.includes(index) || matched.includes(card.text) ? 'flipped' : ''} ${matched.includes(card.text) ? 'matched' : ''}`}
            onClick={() => handleCardClick(index)}
          >
            <div className="card-inner">
              <div className="card-front">
                <div className="card-heart">
                  <HeartIcon size={48} />
                </div>
              </div>
              <div className="card-back">
                <div className="card-text">{card.text}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {message && (
        <div className="match-message">
          <HeartIcon size={24} className="message-icon" />
          {message}
        </div>
      )}
    </div>
  )
}

// Win Screen Component with Staggered Animation
function WinScreen({ timeTaken, onComplete }) {
  const [lineIndex, setLineIndex] = useState(0)
  const [showStats, setShowStats] = useState(false)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const timers = [
      setTimeout(() => setLineIndex(1), 800),
      setTimeout(() => setShowStats(true), 1800),
      setTimeout(() => setLineIndex(2), 2800),
      setTimeout(() => setLineIndex(3), 3800),
      setTimeout(() => setShowButton(true), 4600),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="win-screen">
      <div className="heart-burst">
        {Array.from({ length: 30 }, (_, i) => (
          <div key={i} className="burst-heart" style={{
            '--angle': `${(360 / 30) * i}deg`,
            animationDelay: `${i * 0.03}s`
          }}>
            <HeartIcon size={24} />
          </div>
        ))}
      </div>
      
      {lineIndex >= 1 && (
        <h1 className="win-title staggered-line">
          YAYYY <span className="heartbeat-word">Mamma</span> you did it!
        </h1>
      )}
      
      {showStats && (
        <div className="win-stats smooth-pop-in">
          <div className="stat-badge">
            <HeartIcon size={32} className="stat-icon" />
            <p className="stat-label">Mamma's Speed</p>
            <p className="stat-value">{timeTaken} seconds</p>
          </div>
          <div className="stat-badge certified">
            <span className="trophy-icon">🏆</span>
            <p className="stat-label">Certified</p>
            <p className="stat-value">Smartest Cutie Award</p>
          </div>
        </div>
      )}
      
      {lineIndex >= 2 && (
        <h2 className="win-subtitle staggered-line">
          Now you unlocked something <span className="heartbeat-word">special</span>...
        </h2>
      )}
      
      {lineIndex >= 3 && (
        <p className="win-question staggered-line">
          Are you ready?
        </p>
      )}
      
      {showButton && (
        <button className="glow-button smooth-pop-in" onClick={onComplete}>
          <HeartIcon size={20} className="button-icon" />
          Open My Heart
        </button>
      )}
    </div>
  )
}

// Proposal Page Component
function ProposalPage({ onYes }) {
  const [noButtonPos, setNoButtonPos] = useState(() => ({
    x: Math.random() * 200 - 100,
    y: Math.random() * 150 - 75
  }))
  const [teasingText, setTeasingText] = useState('')
  const [noAttempts, setNoAttempts] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const teasingMessages = [
    "Nice try mamma",
    "No option is not allowed",
    "You are only allowed to say YES",
    "Catch me if you can",
    "Dont even think about it",
    "This button is only for decoration",
    "Eyy stop chasing me baby",
    "You know you want to say YES",
    "Nope, can't touch this one",
    "I'm faster than you mamma"
  ]

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = e.clientX
      const y = e.clientY
      setMousePos({ x, y })
      
      // Get NO button element
      const noButton = document.querySelector('.no-button')
      if (!noButton) return
      
      const rect = noButton.getBoundingClientRect()
      const buttonCenterX = rect.left + rect.width / 2
      const buttonCenterY = rect.top + rect.height / 2
      
      // Calculate distance
      const distance = Math.sqrt(
        Math.pow(x - buttonCenterX, 2) + Math.pow(y - buttonCenterY, 2)
      )
      
      // If cursor is within 120px, move the button
      if (distance < 120) {
        moveNoButton()
      }
    }

    document.addEventListener('mousemove', handleMouseMove)
    return () => document.removeEventListener('mousemove', handleMouseMove)
  }, [noButtonPos])

  const moveNoButton = () => {
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight
    
    // Safe zone boundaries (keep button in visible area)
    const maxX = Math.min(viewportWidth / 2 - 150, 400)
    const maxY = Math.min(viewportHeight / 2 - 150, 300)
    const minX = -maxX
    const minY = -maxY
    
    let newX, newY
    let attempts = 0
    
    // Keep trying until we find a position far from cursor
    do {
      newX = Math.random() * (maxX - minX) + minX
      newY = Math.random() * (maxY - minY) + minY
      attempts++
    } while (
      attempts < 20 &&
      Math.sqrt(Math.pow(newX - noButtonPos.x, 2) + Math.pow(newY - noButtonPos.y, 2)) < 150
    )
    
    setNoButtonPos({ x: newX, y: newY })
    setTeasingText(teasingMessages[noAttempts % teasingMessages.length])
    setNoAttempts(prev => prev + 1)
    
    setTimeout(() => setTeasingText(''), 2000)
  }

  return (
    <div className="proposal-page">
      <div className="proposal-content">
        <h1 className="proposal-title smooth-slide-up">
          <span className="title-icon">🎊</span>
          CONGRATULATIONS <span className="heartbeat-word">MAMMA</span>
          <span className="title-icon">🎊</span>
        </h1>
        <h2 className="proposal-subtitle smooth-slide-up delay-1">
          You officially unlocked my <span className="heartbeat-word">heart</span>...
        </h2>
        
        <div className="proposal-question">
          <h1 className="big-question smooth-slide-up delay-2">
            Will you be my <span className="heartbeat-word">Valentine</span>?
            <HeartIcon size={50} className="question-heart" />
          </h1>
          <p className="flirty-line smooth-slide-up delay-2">Not just this Valentine... but every Valentine with me</p>
        </div>

        <div className="button-container">
          <button className="yes-button" onClick={onYes}>
            <HeartIcon size={24} className="button-icon" />
            YES BABY
          </button>
          
          <button 
            className="no-button"
            style={{
              transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
              transition: 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
            }}
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => e.preventDefault()}
          >
            NO
          </button>
        </div>

        {teasingText && (
          <div className="teasing-text">
            <SparkleIcon size={16} className="teasing-icon" />
            {teasingText}
            <SparkleIcon size={16} className="teasing-icon" />
          </div>
        )}
      </div>
    </div>
  )
}

// Celebration Page Component
function CelebrationPage({ onPlayAgain, onProposalAgain, onShowFinal }) {
  const [floatingMessages, setFloatingMessages] = useState([])
  const [showOptions, setShowOptions] = useState(false)
  
  const loveMessages = [
    "Thank you mamma",
    "I love you baby",
    "My forever Valentine",
    "Kiss now",
    "You are my everything",
    "I am the luckiest boyfriend ever",
    "You make my life beautiful"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      const newMessage = {
        id: Date.now(),
        text: loveMessages[Math.floor(Math.random() * loveMessages.length)],
        x: Math.random() * 80 + 10,
        y: Math.random() * 60 + 20
      }
      
      setFloatingMessages(prev => [...prev, newMessage])
      
      setTimeout(() => {
        setFloatingMessages(prev => prev.filter(msg => msg.id !== newMessage.id))
      }, 4000)
    }, 800)

    // Show options after 5 seconds
    const optionsTimer = setTimeout(() => setShowOptions(true), 5000)

    return () => {
      clearInterval(interval)
      clearTimeout(optionsTimer)
    }
  }, [])

  return (
    <div className="celebration-page">
      {/* Heart Confetti Rain */}
      <div className="confetti-container">
        {Array.from({ length: 50 }, (_, i) => (
          <div 
            key={i} 
            className="confetti-heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          >
            <HeartIcon size={20 + Math.random() * 30} />
          </div>
        ))}
      </div>

      {/* Sparkle Burst */}
      <div className="sparkle-burst">
        {Array.from({ length: 40 }, (_, i) => (
          <div 
            key={i} 
            className="burst-sparkle"
            style={{
              '--angle': `${(360 / 40) * i}deg`,
              animationDelay: `${i * 0.02}s`
            }}
          >
            <SparkleIcon size={16} />
          </div>
        ))}
      </div>

      <div className="celebration-content">
        <h1 className="celebration-title bounce-in">
          YAYYYY THANK YOU <span className="heartbeat-word">BABYYY</span>
          <span className="celebration-emoji">🎉</span>
        </h1>
        <h2 className="celebration-subtitle smooth-slide-up">
          I knew you were <span className="heartbeat-word">mine</span>
          <HeartIcon size={32} className="subtitle-heart" />
        </h2>

        {/* Floating Love Messages */}
        {floatingMessages.map(msg => (
          <div
            key={msg.id}
            className="floating-love-message"
            style={{
              left: `${msg.x}%`,
              top: `${msg.y}%`
            }}
          >
            <HeartIcon size={20} className="message-heart" />
            {msg.text}
          </div>
        ))}

        <div className="final-message">
          Now come here... I deserve a kiss 😘💋
        </div>

        {showOptions && (
          <div className="replay-options">
            <h3 className="options-title">Now what do you want to do next, mamma?</h3>
            <div className="options-buttons">
              <button className="option-button" onClick={onPlayAgain}>
                <HeartIcon size={20} className="button-icon" />
                Play the Love Game Again
              </button>
              <button className="option-button" onClick={onProposalAgain}>
                <HeartIcon size={20} className="button-icon" />
                Win My Heart Once More
              </button>
              <button className="option-button special" onClick={onShowFinal}>
                <SparkleIcon size={20} className="button-icon" />
                Read My Secret Message
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Final Message Component
function FinalMessage({ onClose }) {
  return (
    <div className="final-message-page">
      <div className="love-note-card">
        <div className="card-header smooth-pop-in">
          <HeartIcon size={60} className="card-heart-icon" />
          <h2 className="card-title">One Last Thing...</h2>
        </div>
        
        <div className="card-body">
          <p className="love-paragraph">
            <span className="heartbeat-word">Mamma</span>, you are the most special person in my life.
          </p>
          <p className="love-paragraph">
            You make my world feel warm, safe, and beautiful.
          </p>
          <p className="love-paragraph">
            I don't need a special day to <span className="heartbeat-word">love</span> you,
          </p>
          <p className="love-paragraph">
            but I will still choose you every single day.
          </p>
          
          <div className="signature">
            <HeartIcon size={24} className="signature-heart" />
            <p className="signature-text">Happy Valentine's Day, my <span className="heartbeat-word">love</span>.</p>
            <HeartIcon size={24} className="signature-heart" />
          </div>
        </div>
        
        <button className="close-button" onClick={onClose}>
          <HeartIcon size={20} className="button-icon" />
          Close (but you can't escape my love)
        </button>
      </div>
    </div>
  )
}

export default App
