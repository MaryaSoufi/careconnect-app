import { useEffect, useRef, useState } from 'react'
import TopNav from '../components/TopNav'
import { useTriage } from '../context/TriageContext'
import { symptomCategories } from '../data/decisionTrees'
import { PlantDoodle } from '../components/Doodles'

const RESULT_STYLES = {
  monitor: { box: 'bg-sage border-l-4 border-sage-dark', title: 'text-sage-dark' },
  call: { box: 'bg-amber-light border-l-4 border-amber', title: 'text-amber' },
  er: { box: 'bg-coral-light border-l-4 border-coral', title: 'text-coral' },
}

export default function TriageScreen() {
  const {
    messages,
    categoryVisible,
    selectedCategory,
    currentNode,
    multiSelected,
    done,
    result,
    selectCategory,
    answerSingle,
    toggleMultiValue,
    submitMulti,
    sendFreeText,
  } = useTriage()
  const [input, setInput] = useState('')
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, result, currentNode])

  const handleSend = () => {
    if (!input.trim()) return
    sendFreeText(input)
    setInput('')
  }

  const showQuestion = currentNode && !done && currentNode.type !== 'freetext'

  return (
    <>
      <TopNav eyebrow="Symptom checker" title="What's wrong? 🩺" />
      <div ref={scrollRef} className="screen-content flex-1 overflow-y-auto pb-6">
        <div className="px-5 pt-1">
          <div className="relative mb-5 overflow-hidden rounded-card bg-gradient-to-br from-coral to-berry p-5 pr-16 text-white">
            <PlantDoodle className="pointer-events-none absolute -bottom-3 -right-2 h-20 w-20 rotate-[18deg] opacity-90" />
            <h2 className="font-display mb-1 text-lg font-semibold">Don't Google it.</h2>
            <p className="text-xs opacity-85">
              Answer a few questions and we'll tell you exactly what to do — no diagnosis, just clear next steps.
            </p>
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

        {categoryVisible && (
          <div className="mt-3 flex flex-col gap-2 px-5">
            {symptomCategories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => selectCategory(cat.key)}
                className={`flex items-center gap-2.5 rounded-card-sm border-[1.5px] px-4 py-3 text-left text-[13px] font-medium transition-all ${
                  selectedCategory === cat.key
                    ? 'border-sage-dark bg-sage font-semibold text-sage-dark'
                    : 'border-hairline bg-white text-ink hover:border-sage-mid hover:bg-sage hover:text-sage-dark'
                }`}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        )}

        {showQuestion && currentNode.type === 'single' && (
          <div className="mt-3 flex flex-col gap-2 px-5">
            {currentNode.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => answerSingle(opt.value, opt.label)}
                className="rounded-card-sm border-[1.5px] border-hairline bg-white px-4 py-3 text-left text-[13px] font-medium text-ink transition-all hover:border-sage-mid hover:bg-sage hover:text-sage-dark"
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {showQuestion && currentNode.type === 'multi' && (
          <div className="mt-3 flex flex-col gap-2 px-5">
            {currentNode.options.map((opt) => {
              const checked = multiSelected.includes(opt.value)
              return (
                <button
                  key={opt.value}
                  onClick={() => toggleMultiValue(opt.value)}
                  className={`flex items-center gap-2.5 rounded-card-sm border-[1.5px] px-4 py-3 text-left text-[13px] font-medium transition-all ${
                    checked ? 'border-sage-dark bg-sage text-sage-dark' : 'border-hairline bg-white text-ink hover:border-sage-mid'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-[5px] border-2 text-[10px] ${
                      checked ? 'border-sage-dark bg-sage-dark text-white' : 'border-hairline'
                    }`}
                  >
                    {checked && '✓'}
                  </span>
                  {opt.label}
                </button>
              )
            })}
            <button
              onClick={submitMulti}
              className="mt-1 rounded-card-sm bg-sage-dark px-4 py-3 text-[13px] font-bold text-white transition-colors hover:bg-sage-mid"
            >
              Continue
            </button>
          </div>
        )}

        {result && (
          <div className={`mx-5 mt-3 rounded-card p-4 ${RESULT_STYLES[result.level].box}`}>
            <h4 className={`font-display mb-1 text-sm font-semibold ${RESULT_STYLES[result.level].title}`}>
              {result.icon} {result.title}
            </h4>
            <p className="text-xs leading-relaxed text-ink-mid">{result.reason}</p>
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
