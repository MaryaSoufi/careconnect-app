import { useEffect, useRef, useState } from 'react'
import TopNav from '../components/TopNav'
import { useTriage } from '../context/TriageContext'
import { triageOptions } from '../data/triageData'
import { PlantDoodle } from '../components/Doodles'

const RESULT_STYLES = {
  monitor: { box: 'bg-sage border-l-4 border-sage-dark', title: 'text-sage-dark' },
  call: { box: 'bg-amber-light border-l-4 border-amber', title: 'text-amber' },
  er: { box: 'bg-coral-light border-l-4 border-coral', title: 'text-coral' },
}

export default function TriageScreen() {
  const { messages, optionsVisible, selectedKey, result, selectOption, sendFreeText } = useTriage()
  const [input, setInput] = useState('')
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, result])

  const handleSend = () => {
    if (!input.trim()) return
    sendFreeText(input)
    setInput('')
  }

  return (
    <>
      <TopNav eyebrow="Symptom checker" title="What's wrong? 🩺" />
      <div ref={scrollRef} className="screen-content flex-1 overflow-y-auto pb-6">
        <div className="px-5 pt-1">
          <div className="relative mb-5 overflow-hidden rounded-card bg-gradient-to-br from-coral to-berry p-5 pr-16 text-white">
            <PlantDoodle className="pointer-events-none absolute -bottom-3 -right-2 h-20 w-20 rotate-[18deg] opacity-90" />
            <h2 className="font-display mb-1 text-lg font-semibold">Don't Google it.</h2>
            <p className="text-xs opacity-85">Answer a few questions and we'll tell you exactly what to do.</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 px-5">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-end gap-2 ${m.sender === 'bot' ? 'self-start' : 'flex-row-reverse self-end'}`}
            >
              {m.sender === 'bot' && (
                <span className="mb-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-sage text-sm">
                  🌿
                </span>
              )}
              <div
                className={`max-w-[76%] rounded-[20px] px-4 py-3 text-[13px] leading-relaxed ${
                  m.sender === 'bot'
                    ? 'rounded-bl-md border border-hairline bg-white text-ink shadow-card'
                    : 'rounded-br-md bg-sage-dark text-white'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {optionsVisible && (
          <div className="mt-3 flex flex-col gap-2 px-5">
            {triageOptions.map((opt) => (
              <button
                key={opt.key}
                onClick={() => selectOption(opt.key)}
                className={`flex items-center gap-2.5 rounded-card-sm border-[1.5px] px-4 py-3 text-left text-[13px] font-medium transition-all ${
                  selectedKey === opt.key
                    ? 'border-sage-dark bg-sage font-semibold text-sage-dark'
                    : 'border-hairline bg-white text-ink hover:border-sage-mid hover:bg-sage hover:text-sage-dark'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {result && (
          <div className={`mx-5 mt-3 rounded-card p-4 ${RESULT_STYLES[result.level].box}`}>
            <h4 className={`font-display mb-1 text-sm font-semibold ${RESULT_STYLES[result.level].title}`}>
              {result.icon} {result.title}
            </h4>
            <p className="text-xs leading-relaxed text-ink-mid">{result.msg}</p>
          </div>
        )}
      </div>

      <div className="flex flex-shrink-0 items-center gap-2.5 border-t border-hairline bg-warmwhite px-5 py-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Or describe the symptom..."
          className="flex-1 rounded-full border-none bg-peach px-[18px] py-3 text-[13px] text-ink outline-none placeholder:text-ink-light"
        />
        <button
          onClick={handleSend}
          className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-sage-dark text-lg text-white transition-colors hover:bg-sage-mid"
        >
          →
        </button>
      </div>
    </>
  )
}
