// Pure, deterministic tree-walking logic — no AI, no network calls.
// See src/data/decisionTrees.js for the tree shape and rationale.

export function getNode(tree, nodeId) {
  return tree.nodes[nodeId]
}

// Resolves one answer at the current node.
// Returns either { next: nodeId } to continue, or a terminal
// { verdict, ruleId, reason } to end the session.
export function resolveStep(tree, nodeId, selectedValues) {
  const node = getNode(tree, nodeId)

  if (node.type === 'multi') {
    const result = node.resolve(selectedValues)
    return { terminal: true, ...result }
  }

  const option = node.options.find((o) => o.value === selectedValues[0])

  // Fail-safe: an unrecognized answer never resolves to a lower-urgency
  // guess — it defaults to call_nurse.
  if (!option) {
    return {
      terminal: true,
      verdict: 'call_nurse',
      ruleId: 'unmatched_answer_default',
      reason: "That didn't match an expected answer, so it's safest to have your nurse take a look.",
    }
  }

  if (option.verdict) {
    return { terminal: true, verdict: option.verdict, ruleId: option.ruleId, reason: option.reason }
  }

  return { terminal: false, next: option.next }
}

export const VERDICT_COPY = {
  monitor: { level: 'monitor', icon: '🟢', title: 'Monitor at home' },
  call_nurse: { level: 'call', icon: '📞', title: 'Message your nurse' },
  er: { level: 'er', icon: '🚨', title: 'Go to the ER now' },
}
