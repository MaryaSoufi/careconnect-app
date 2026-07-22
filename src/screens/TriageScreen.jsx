import { useEffect, useRef, useState } from 'react'
import TopNav from '../components/TopNav'
import ExportSummaryModal from '../components/ExportSummaryModal'
import { useTriage } from '../context/TriageContext'
import { symptomCategories } from '../data/decisionTrees'
import { PlantDoodle } from '../components/Doodles'

const RESULT_STYLES = {
  monitor: { box: 'bg-verdict-monitor-tint border-l-4 border-verdict-monitor', title: 'text-verdict-monitor' },
  call: { box: 'bg-verdict-call-tint border-l-4 border-verdict-call', title: 'text-verdict-call' },
  er: { box: 'bg-verdict-er-tint border-l-4 border-verdict-er', title: 'text-verdict-er' },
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
  const [exportOpen, setExportOpen] = useState(false)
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
          <div className="relative mb-5 overflow-hidden rounded-card bg-teal p-5 pr-16 text-white">
            <PlantDoodle className="pointer-events-none absolute -bottom-3 -right-2 h-20 w-20 rotate-[18deg] opacity-90" />
            <h2 className="mb-1 text-lg font-semibold">Don't Google it.</h2>
            <p className="text-xs opacity-80">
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
                <span className="mb-1 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-sage-tint text-sm">
                  🌿
                </span>
              )}
              <div
                className={`max-w-[76%] rounded-[20px] px-4 py-3 text-[13px] leading-relaxed ${
                  m.sender === 'bot'
                    ? 'rounded-bl-md border border-hairline bg-white text-teal shadow-card'
                    : 'rounded-br-md bg-teal text-white'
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
                className={`flex min-h-touch items-center gap-2.5 rounded-card-sm border-[1.5px] px-4 py-3 text-left text-[13px] font-medium transition-all ${
                  selectedCategory === cat.key
                    ? 'border-teal bg-sage-tint font-semibold text-teal'
                    : 'border-hairline bg-white text-teal hover:border-teal-mid hover:bg-sage-tint'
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
                className="min-h-touch rounded-card-sm border-[1.5px] border-hairline bg-white px-4 py-3 text-left text-[13px] font-medium text-teal transition-all hover:border-teal-mid hover:bg-sage-tint"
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
                  className={`flex min-h-touch items-center gap-2.5 rounded-card-sm border-[1.5px] px-4 py-3 text-left text-[13px] font-medium transition-all ${
                    checked ? 'border-teal bg-sage-tint text-teal' : 'border-hairline bg-white text-teal hover:border-teal-mid'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-[5px] border-2 text-[10px] ${
                      checked ? 'border-teal bg-teal text-white' : 'border-hairline'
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
              className="mt-1 min-h-touch rounded-card-sm bg-teal px-4 text-[13px] font-bold text-white transition-colors hover:bg-teal/90"
            >
              Continue
            </button>
          </div>
        )}

        {result && (
          <div className={`mx-5 mt-3 rounded-card p-4 ${RESULT_STYLES[result.level].box}`}>
            <h4 className={`mb-1 text-sm font-semibold ${RESULT_STYLES[result.level].title}`}>
              {result.icon} {result.title}
            </h4>
            <p className="text-xs leading-relaxed text-teal">{result.reason}</p>
            {result.level === 'er' && (
              <button
                onClick={() => setExportOpen(true)}
                className="mt-3 min-h-touch rounded-full border border-verdict-er px-3 text-[11px] font-semibold text-verdict-er"
              >
                Export summary for the ER
              </button>
            )}
          </div>
        )}
      </div>

      <div className="flex-shrink-0 border-t border-hairline bg-white">
        <div className="flex items-center gap-2.5 px-5 py-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Or describe the symptom..."
            className="min-h-touch flex-1 rounded-full border-none bg-offwhite px-[18px] text-[13px] text-teal outline-none placeholder:text-teal-mid"
          />
          <button
            onClick={handleSend}
            className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-teal text-lg text-white transition-colors hover:bg-teal/90"
          >
            →
          </button>
        </div>
        <p className="pb-2 text-center text-[10px] text-teal">Decision support — not a diagnosis</p>
      </div>

      <ExportSummaryModal open={exportOpen} onClose={() => setExportOpen(false)} />
    </>
  )
}
