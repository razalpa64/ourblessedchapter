import { useCallback, useEffect, useState } from 'react'
import EnvelopeScene from './components/EnvelopeScene'
import InvitationCard from './components/InvitationCard'
import SacredVerse from './components/SacredVerse'
import Countdown from './components/Countdown'
import EventDetails from './components/EventDetails'
import Closing from './components/Closing'
import ScrollProgress from './components/ScrollProgress'
import { RevealGate } from './components/Reveal'

export default function App() {
  const [sceneVisible, setSceneVisible] = useState(true)
  const [revealed, setRevealed] = useState(false)
  const [sceneKey, setSceneKey] = useState(0)

  /* keep the page still while the envelope is sealed */
  useEffect(() => {
    const body = document.body
    body.classList.toggle('is-locked', !revealed)
    return () => body.classList.remove('is-locked')
  }, [revealed])

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  /* reveal the card immediately as the envelope begins its final cross-dissolve */
  const handleReveal = useCallback(() => {
    setRevealed(true)
  }, [])

  const handleOpened = useCallback(() => {
    setSceneVisible(false)
    setRevealed(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
    /* hand focus to the invitation so keyboard and screen-reader guests land in it */
    requestAnimationFrame(() => document.getElementById('invitation')?.focus())
  }, [])

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setRevealed(false)
    setSceneKey((k) => k + 1)
    setSceneVisible(true)
  }, [])

  return (
    <>
      <ScrollProgress visible={revealed && !sceneVisible} />

      {sceneVisible && (
        <EnvelopeScene key={sceneKey} onComplete={handleOpened} onReveal={handleReveal} />
      )}

      <div inert={sceneVisible || undefined} aria-hidden={sceneVisible ? 'true' : undefined}>
        <main>
          <div className="paper-green relative isolate overflow-x-clip">
            <InvitationCard revealed={revealed} />
            <RevealGate active={revealed}>
              <SacredVerse />
              <Countdown />
            </RevealGate>
          </div>
          <div aria-hidden="true" className="h-10 bg-gradient-to-b from-[#1c2b22] to-[#f3ebdd]" />
          <RevealGate active={revealed}>
            <EventDetails />
          </RevealGate>
          <div aria-hidden="true" className="h-10 bg-gradient-to-b from-[#f3ebdd] to-[#1c2b22]" />
        </main>

        <RevealGate active={revealed}>
          <Closing onReplay={handleReplay} />
        </RevealGate>
      </div>
    </>
  )
}
