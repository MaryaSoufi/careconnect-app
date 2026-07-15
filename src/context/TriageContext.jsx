import { createContext, useCallback, useContext, useState } from 'react'
import { triageData } from '../data/triageData'
import { useToast } from './ToastContext'

const TriageContext = createContext(null)

const initialMessages = [
  { id: 'intro', sender: 'bot', text: "Hi Joanna! I'm here to help. What symptom is your mum experiencing?" },
]

export function TriageProvider({ children }) {
  const { showToast } = useToast()
  const [messages, setMessages] = useState(initialMessages)
  const [optionsVisible, setOptionsVisible] = useState(true)
  const [selectedKey, setSelectedKey] = useState(null)
  const [done, setDone] = useState(false)
  const [result, setResult] = useState(null)

  const reset = useCallback(() => {
    setMessages(initialMessages)
    setOptionsVisible(true)
    setSelectedKey(null)
    setDone(false)
    setResult(null)
  }, [])

  const addMessage = useCallback((sender, text) => {
    setMessages((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, sender, text }])
  }, [])

  const selectOption = useCallback(
    (key) => {
      if (done) return
      setDone(true)
      setSelectedKey(key)
      const data = triageData[key]

      addMessage('user', data.label)

      setTimeout(() => {
        addMessage('bot', 'How long has this been going on?')
        setTimeout(() => {
          addMessage('user', 'About an hour')
          setTimeout(() => {
            addMessage('bot', "Got it. Based on what you told me, here's what to do:")
            setResult(data)
            if (data.level !== 'monitor') {
              showToast('Nurse Sandra has been notified 🔔')
            }
            setOptionsVisible(false)
          }, 800)
        }, 600)
      }, 500)
    },
    [done, addMessage, showToast],
  )

  const sendFreeText = useCallback(
    (text) => {
      if (!text.trim()) return
      addMessage('user', text.trim())
      setOptionsVisible(false)
      setTimeout(() => {
        addMessage(
          'bot',
          "I've passed this to Nurse Sandra. She will reply within 2 hours. Your care log has been updated. ✓",
        )
        showToast('Message sent to Nurse Sandra ✓')
      }, 800)
    },
    [addMessage, showToast],
  )

  return (
    <TriageContext.Provider
      value={{ messages, optionsVisible, selectedKey, done, result, reset, selectOption, sendFreeText }}
    >
      {children}
    </TriageContext.Provider>
  )
}

export function useTriage() {
  const ctx = useContext(TriageContext)
  if (!ctx) throw new Error('useTriage must be used within a TriageProvider')
  return ctx
}
