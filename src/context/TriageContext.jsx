import { createContext, useCallback, useContext, useState } from 'react'
import { decisionTrees } from '../data/decisionTrees'
import { getNode, resolveStep, VERDICT_COPY } from '../lib/triageEngine'
import { useToast } from './ToastContext'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient'

const TriageContext = createContext(null)

const initialMessages = [
  { id: 'intro', sender: 'bot', text: "Hi Joanna! I'm here to help. What symptom is your mum experiencing?" },
]

export function TriageProvider({ children }) {
  const { showToast } = useToast()
  const [messages, setMessages] = useState(initialMessages)
  const [categoryVisible, setCategoryVisible] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [treeKey, setTreeKey] = useState(null)
  const [nodeId, setNodeId] = useState(null)
  const [multiSelected, setMultiSelected] = useState([])
  const [done, setDone] = useState(false)
  const [result, setResult] = useState(null)

  const reset = useCallback(() => {
    setMessages(initialMessages)
    setCategoryVisible(true)
    setSelectedCategory(null)
    setTreeKey(null)
    setNodeId(null)
    setMultiSelected([])
    setDone(false)
    setResult(null)
  }, [])

  const addMessage = useCallback((sender, text) => {
    setMessages((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, sender, text }])
  }, [])

  const recordTriageSession = useCallback(async (category, tree, terminal) => {
    if (!isSupabaseConfigured) return
    await supabase.from('triage_sessions').insert({
      symptom_category: category,
      symptom_label: tree.label,
      verdict: terminal.verdict,
      triggered_rule_id: terminal.ruleId,
      reason: terminal.reason,
    })
  }, [])

  const finish = useCallback(
    (category, tree, terminal) => {
      setTimeout(() => {
        addMessage('bot', "Got it. Based on what you told me, here's what to do:")
        setResult({ ...VERDICT_COPY[terminal.verdict], reason: terminal.reason })
        setDone(true)
        if (terminal.verdict !== 'monitor') {
          showToast('Nurse Sandra has been notified 🔔')
        }
        recordTriageSession(category, tree, terminal)
      }, 700)
    },
    [addMessage, showToast, recordTriageSession],
  )

  const selectCategory = useCallback(
    (key) => {
      if (selectedCategory) return
      const tree = decisionTrees[key]
      setSelectedCategory(key)
      setCategoryVisible(false)
      addMessage('user', `${tree.icon} ${tree.label}`)

      const startNode = getNode(tree, tree.start)
      setTreeKey(key)
      setNodeId(tree.start)

      if (startNode.type === 'freetext') {
        setTimeout(() => addMessage('bot', startNode.text), 500)
        return
      }
      setTimeout(() => addMessage('bot', startNode.text), 500)
    },
    [selectedCategory, addMessage],
  )

  const answerSingle = useCallback(
    (value, label) => {
      if (done || !treeKey) return
      addMessage('user', label)
      const tree = decisionTrees[treeKey]
      const step = resolveStep(tree, nodeId, [value])

      if (step.terminal) {
        finish(treeKey, tree, step)
        return
      }
      setNodeId(step.next)
      setTimeout(() => {
        const nextNode = getNode(tree, step.next)
        addMessage('bot', nextNode.text)
      }, 500)
    },
    [done, treeKey, nodeId, addMessage, finish],
  )

  const toggleMultiValue = useCallback((value) => {
    setMultiSelected((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]))
  }, [])

  const submitMulti = useCallback(() => {
    if (done || !treeKey) return
    const tree = decisionTrees[treeKey]
    const currentNode = getNode(tree, nodeId)
    const labels = currentNode.options.filter((o) => multiSelected.includes(o.value)).map((o) => o.label)
    addMessage('user', labels.length ? labels.join(', ') : 'None of these')
    const step = resolveStep(tree, nodeId, multiSelected)
    if (step.terminal) {
      finish(treeKey, tree, step)
    }
  }, [done, treeKey, nodeId, multiSelected, addMessage, finish])

  const sendFreeText = useCallback(
    async (text) => {
      const trimmed = text.trim()
      if (!trimmed) return
      addMessage('user', trimmed)
      setCategoryVisible(false)

      if (isSupabaseConfigured) {
        await supabase.from('messages').insert({ sender_role: 'caregiver', body: trimmed })
      }

      setTimeout(() => {
        addMessage(
          'bot',
          "I've passed this to Nurse Sandra. She will reply within 2 hours. Your message has been sent. ✓",
        )
        showToast('Message sent to Nurse Sandra ✓')
      }, 700)

      // Typing a free-text description while a category is selected (or
      // before choosing one) always resolves to "message your nurse" —
      // it never guesses a verdict from unstructured text.
      if (!done && treeKey) {
        const tree = decisionTrees[treeKey]
        const otherNode = getNode(decisionTrees.other, decisionTrees.other.start)
        recordTriageSession(treeKey, tree, {
          verdict: 'call_nurse',
          ruleId: 'described_in_free_text',
          reason: otherNode.reason,
        })
        setDone(true)
      }
    },
    [addMessage, showToast, done, treeKey, recordTriageSession],
  )

  const currentNode = treeKey && nodeId ? getNode(decisionTrees[treeKey], nodeId) : null

  return (
    <TriageContext.Provider
      value={{
        messages,
        categoryVisible,
        selectedCategory,
        currentNode,
        multiSelected,
        done,
        result,
        reset,
        selectCategory,
        answerSingle,
        toggleMultiValue,
        submitMulti,
        sendFreeText,
      }}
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
