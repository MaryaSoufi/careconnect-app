import { createContext, useCallback, useContext, useRef, useState } from 'react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)
  const timeoutRef = useRef(null)

  const showToast = useCallback((text) => {
    clearTimeout(timeoutRef.current)
    setMessage(text)
    setVisible(true)
    timeoutRef.current = setTimeout(() => setVisible(false), 2800)
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        className={`sticker fixed bottom-32 left-1/2 z-[100] -translate-x-1/2 whitespace-nowrap rounded-full bg-[#3E2A22] px-5 py-3 text-sm font-medium text-white transition-all duration-300 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0 pointer-events-none'
        }`}
      >
        {message}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within a ToastProvider')
  return ctx
}
