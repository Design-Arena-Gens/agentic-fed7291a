import { useState, useEffect, useRef } from 'react'
import Head from 'next/head'

export default function HorrorStoryVideo() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentScene, setCurrentScene] = useState(0)
  const audioRef = useRef(null)

  const scenes = [
    {
      text: "The Midnight Visitor",
      subtitle: "A Horror Story",
      duration: 3000,
      background: '#000000'
    },
    {
      text: "It was 3:00 AM when Sarah woke to the sound of scratching...",
      duration: 5000,
      background: '#0a0a0a'
    },
    {
      text: "The scratching came from inside the walls.",
      duration: 4000,
      background: '#050505'
    },
    {
      text: "She lay frozen in bed, listening...",
      duration: 4000,
      background: '#0a0a0a'
    },
    {
      text: "Scratch... scratch... scratch...",
      duration: 5000,
      background: '#000000'
    },
    {
      text: "Then it stopped.",
      duration: 3000,
      background: '#050505'
    },
    {
      text: "Sarah slowly reached for her phone...",
      duration: 4000,
      background: '#0a0a0a'
    },
    {
      text: "When suddenly—",
      duration: 2000,
      background: '#000000'
    },
    {
      text: "BANG! BANG! BANG!",
      duration: 3000,
      background: '#1a0000'
    },
    {
      text: "Three loud knocks on her bedroom door.",
      duration: 4000,
      background: '#0a0a0a'
    },
    {
      text: "But Sarah lived alone...",
      duration: 4000,
      background: '#050505'
    },
    {
      text: "And she had no bedroom door.",
      duration: 5000,
      background: '#000000'
    },
    {
      text: "THE END",
      duration: 4000,
      background: '#000000'
    }
  ]

  useEffect(() => {
    if (isPlaying && currentScene < scenes.length) {
      const timer = setTimeout(() => {
        if (currentScene < scenes.length - 1) {
          setCurrentScene(currentScene + 1)
        } else {
          setIsPlaying(false)
          setCurrentScene(0)
        }
      }, scenes[currentScene].duration)

      return () => clearTimeout(timer)
    }
  }, [isPlaying, currentScene])

  const handlePlay = () => {
    setIsPlaying(true)
    setCurrentScene(0)
    if (audioRef.current) {
      audioRef.current.play()
    }
  }

  const handleReset = () => {
    setIsPlaying(false)
    setCurrentScene(0)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }

  return (
    <>
      <Head>
        <title>The Midnight Visitor - A Horror Story</title>
        <meta name="description" content="An atmospheric horror story video" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="container">
        {!isPlaying && currentScene === 0 && (
          <div className="start-screen">
            <h1 className="title glitch" data-text="THE MIDNIGHT VISITOR">
              THE MIDNIGHT VISITOR
            </h1>
            <p className="warning">⚠️ Warning: Contains horror content ⚠️</p>
            <button onClick={handlePlay} className="play-button">
              ▶ WATCH NOW
            </button>
          </div>
        )}

        {isPlaying && (
          <>
            <div
              className="video-scene"
              style={{ backgroundColor: scenes[currentScene].background }}
            >
              <div className="scene-content">
                {currentScene === 0 && (
                  <div className="title-scene">
                    <h1 className="scene-title fade-in">{scenes[currentScene].text}</h1>
                    <p className="scene-subtitle fade-in-delay">{scenes[currentScene].subtitle}</p>
                  </div>
                )}

                {currentScene > 0 && currentScene < scenes.length - 1 && (
                  <p className={`scene-text ${currentScene === 8 ? 'jumpscare' : 'fade-in'}`}>
                    {scenes[currentScene].text}
                  </p>
                )}

                {currentScene === scenes.length - 1 && (
                  <div className="end-scene">
                    <h1 className="scene-title fade-in">{scenes[currentScene].text}</h1>
                    <button onClick={handleReset} className="replay-button fade-in-delay">
                      ↻ WATCH AGAIN
                    </button>
                  </div>
                )}
              </div>

              <div className="vignette"></div>
              {currentScene === 4 && <div className="scratch-overlay"></div>}
              {currentScene === 8 && <div className="flash-overlay"></div>}
            </div>

            <audio ref={audioRef} loop>
              <source src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBjGL0fPTgjMGHm7A7+OYSA0PVq3n7a1aGA1Kou742GYgBziP1PLPfS0GI3nJ7+CUPwoSYrPq7KhUFApFnuDyv2wiBjGM0fPSgzQGHm/A7+OZSAwPVqzn7a1bGA1Kon742GYhBziP1PLPfS0GI3jJ7+CUPwoSYrPq7KhUFApFnuDyv2wiBjGM0fPSgzQGHm/A7+OZSAwPVqzn7a1bGA1Kon742GYhBziP1PLPfS0GI3jJ7+CUPwoSYrPq7KhUFApFnuDyv2wiBjGM0fPSgzQGHm/A7+OZSAwPVqzn7a1bGA1Kon742GYhBziP1PLPfS0GI3jJ7+CUPwoSYrPq7KhUFApFnuDyv2wiBjGM0fPSgzQGHm/A7+OZSAwPVqzn7a1bGA1Kon742GYhBziP1PLPfS0GI3jJ7+CUPwoSYrPq7KhUFApFnuDyv2wiBjGM0fPSgzQGHm/A7+OZSAwPVqzn7a1bGA1Kon742GYhBziP1PLPfS0GI3jJ7+CUPwoSYrPq7KhUFApFnuDyv2wiBjGM0fPSgzQGHm/A7+OZSAwPVqzn7a1bGA1Kon742GYhBziP1PLPfS0GI3jJ7+CUPwoSYrPq7KhUFApFnuDyv2wiBjGM0fPSgzQGHm/A7+OZSAwPVqzn7a1bGA1Kon742GYhBziP1PLPfS0GI3jJ7+CUPwoSYrPq7KhUFApFnuDyv2wiBjGM0fPSgzQGHm/A7+OZSAwPVqzn7a1bGA1Kon742GYhBziP1PLPfS0GI3jJ7+CUPwoSYrPq7A==" type="audio/wav" />
            </audio>
          </>
        )}
      </main>
    </>
  )
}
