import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [stage, setStage] = useState('landing') // landing, game, proposal, celebration
  const [textIndex, setTextIndex] = useState(0)
  const [showButton, setShowButton] = useState(false)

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

  return (
    <div className="app">
      <FloatingHearts />
      <FloatingSparkles />
      
      {stage === 'landing' && (
        <LandingPage 
          textIndex={textIndex} 
          showButton={showButton}
          onStart={() => setStage('game')}
        />
      )}
      
      {stage === 'game' && (
        <MemoryGame onComplete={() => setStage('proposal')} />
      )}
      
      {stage === 'proposal' && (
        <ProposalPage onYes={() => setStage('celebration')} />
      )}
      
      {stage === 'celebration' && (
        <CelebrationPage />
      )}
    </div>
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
            fontSize: `${20 + Math.random() * 20}px`,
            opacity: 0.3 + Math.random() * 0.3
          }}
        >
          ❤️
        </div>
      ))}
    </div>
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
          ✨
        </div>
      ))}
    </div>
  )
}

// Landing Page Component
function LandingPage({ textIndex, showButton, onStart }) {
  const texts = [
    "",
    "Hiii Mamma",
    "Ready for a tiny love challenge?",
    "Only my cutest girl can unlock what's inside"
  ]

  return (
    <div className="landing-page">
      <div className="intro-text">
        {textIndex >= 1 && (
          <h1 className="fade-in-text">{texts[1]}</h1>
        )}
        {textIndex >= 2 && (
          <h2 className="fade-in-text delay-1">{texts[2]}</h2>
        )}
        {textIndex >= 3 && (
          <h3 className="fade-in-text delay-2">{texts[3]}</h3>
        )}
      </div>
      
      {showButton && (
        <button className="glow-button fade-in-button" onClick={onStart}>
          Start the Love Game 💕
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

  const matchMessages = [
    "Awww you're my smart mamma",
    "Oii that's my babyyy",
    "Stop being so perfect",
    "My cutie is winning",
    "Too cute, too smart, too mine"
  ]

  useEffect(() => {
    const shuffled = [...cardPairs, ...cardPairs]
      .sort(() => Math.random() - 0.5)
      .map((text, index) => ({ id: index, text, matched: false }))
    setCards(shuffled)
  }, [])

  useEffect(() => {
    if (matched.length === cardPairs.length && matched.length > 0) {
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
        setMatched([...matched, cards[first].text])
        setMessage(matchMessages[Math.floor(Math.random() * matchMessages.length)])
        setTimeout(() => setMessage(''), 2000)
        setFlipped([])
      } else {
        setTimeout(() => setFlipped([]), 1000)
      }
    }
  }

  if (showWin) {
    return (
      <div className="win-screen">
        <div className="heart-burst">
          {Array.from({ length: 30 }, (_, i) => (
            <div key={i} className="burst-heart" style={{
              '--angle': `${(360 / 30) * i}deg`,
              animationDelay: `${i * 0.03}s`
            }}>❤️</div>
          ))}
        </div>
        <h1 className="win-title">YAYYY Mamma you did it! 🎉</h1>
        <h2 className="win-subtitle">Now you unlocked something special...</h2>
        <button className="glow-button" onClick={onComplete}>
          Open My Heart 💖
        </button>
      </div>
    )
  }

  return (
    <div className="memory-game">
      <h2 className="game-title">Match the Love Cards 💕</h2>
      <div className="cards-grid">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className={`card ${flipped.includes(index) || matched.includes(card.text) ? 'flipped' : ''} ${matched.includes(card.text) ? 'matched' : ''}`}
            onClick={() => handleCardClick(index)}
          >
            <div className="card-inner">
              <div className="card-front">
                <div className="card-heart">💗</div>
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
          {message} 💕
        </div>
      )}
    </div>
  )
}

// Proposal Page Component
function ProposalPage({ onYes }) {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 })
  const [teasingText, setTeasingText] = useState('')
  const [noAttempts, setNoAttempts] = useState(0)

  const teasingMessages = [
    "Eyy dont even think about it",
    "No option not available for you mamma",
    "Nice try baby 😏",
    "Nope, can't click this one 💕",
    "Stop chasing me mamma 😘",
    "You know you want to say YES 💖"
  ]

  const handleNoHover = () => {
    const maxX = 400
    const maxY = 300
    const newX = Math.random() * maxX - maxX / 2
    const newY = Math.random() * maxY - maxY / 2
    
    setNoButtonPos({ x: newX, y: newY })
    setTeasingText(teasingMessages[noAttempts % teasingMessages.length])
    setNoAttempts(noAttempts + 1)
    
    setTimeout(() => setTeasingText(''), 2000)
  }

  return (
    <div className="proposal-page">
      <div className="proposal-content">
        <h1 className="proposal-title">CONGRATULATIONS MAMMA 🎊</h1>
        <h2 className="proposal-subtitle">You officially unlocked my heart...</h2>
        
        <div className="proposal-question">
          <h1 className="big-question">Will you be my Valentine? 💕</h1>
          <p className="flirty-line">Not just this Valentine... but every Valentine with me</p>
        </div>

        <div className="button-container">
          <button className="yes-button" onClick={onYes}>
            YES BABY 💖
          </button>
          
          <button 
            className="no-button"
            style={{
              transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
              transition: 'transform 0.3s ease-out'
            }}
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoHover}
          >
            NO
          </button>
        </div>

        {teasingText && (
          <div className="teasing-text">
            {teasingText}
          </div>
        )}
      </div>
    </div>
  )
}

// Celebration Page Component
function CelebrationPage() {
  const [floatingMessages, setFloatingMessages] = useState([])
  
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

    return () => clearInterval(interval)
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
              fontSize: `${20 + Math.random() * 30}px`
            }}
          >
            ❤️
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
            ✨
          </div>
        ))}
      </div>

      <div className="celebration-content">
        <h1 className="celebration-title bounce-in">
          YAYYYY THANK YOU BABYYY 🎉💕
        </h1>
        <h2 className="celebration-subtitle fade-in-slow">
          I knew you were mine 💖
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
            {msg.text} 💕
          </div>
        ))}

        <div className="final-message">
          Now come here... I deserve a kiss 😘💋
        </div>
      </div>
    </div>
  )
}

export default App
