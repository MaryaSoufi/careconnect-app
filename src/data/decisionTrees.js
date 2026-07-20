// Deterministic symptom-triage decision trees.
//
// Adapted from the worked "sudden confusion" example and the red-flag
// structure described in the CareConnect offline triage spec: original
// question wording, informed by (not copied from) the 4AT delirium-screen
// concepts (alertness / mental status / attention / acute onset) and
// Beers/STOPP-style medication-risk framing. Each of these is a first
// draft for a clinical advisor to review before any real-world use — see
// README.md.
//
// A tree is a set of nodes keyed by id. Every node is either:
//   - a question node: { text, type: 'single'|'multi', options }
//       single-select options carry either `next` (id of the next node)
//       or a terminal `verdict` + `ruleId` + `reason`.
//       multi-select nodes carry a `resolve(selectedValues)` function that
//       returns a terminal { verdict, ruleId, reason }.
// Fail-safe rule (non-negotiable, per spec): any unmatched or ambiguous
// path defaults to 'call_nurse' at minimum — never silently to 'monitor'.

export const decisionTrees = {
  chest_pain: {
    label: 'Chest pain or tightness',
    icon: '💛',
    start: 'q1',
    nodes: {
      q1: {
        text: 'Is the pain severe or crushing, or spreading to the arm, jaw, or back?',
        type: 'single',
        options: [
          {
            label: 'Yes',
            value: 'yes',
            verdict: 'er',
            ruleId: 'rf_classic_cardiac_pattern',
            reason: 'Severe or spreading chest pain needs emergency assessment right away — call 112 or go to the nearest ER.',
          },
          { label: 'No', value: 'no', next: 'q2' },
        ],
      },
      q2: {
        text: 'Is she also short of breath, sweating, or nauseous right now?',
        type: 'single',
        options: [
          {
            label: 'Yes',
            value: 'yes',
            verdict: 'er',
            ruleId: 'rf_associated_symptoms',
            reason: 'Chest pain together with breathlessness, sweating, or nausea can signal a heart emergency — this needs an ER, not a wait-and-see.',
          },
          { label: 'No', value: 'no', next: 'q3' },
        ],
      },
      q3: {
        text: 'How long has the pain been going on?',
        type: 'single',
        options: [
          {
            label: 'Just started, under 30 minutes',
            value: 'new',
            verdict: 'call_nurse',
            ruleId: 'new_onset_chest_pain',
            reason: 'New chest pain — even mild — should be reviewed by your nurse the same day.',
          },
          {
            label: "It's been a dull ache for hours or days",
            value: 'persistent',
            verdict: 'call_nurse',
            ruleId: 'persistent_chest_pain',
            reason: "Chest pain doesn't get a monitor-at-home verdict on its own — message your nurse today so it can be properly assessed.",
          },
        ],
      },
    },
  },

  breathing: {
    label: 'Trouble breathing',
    icon: '💨',
    start: 'q1',
    nodes: {
      q1: {
        text: 'Is she struggling to breathe even at rest, turning blue/grey around the lips, or unable to speak full sentences?',
        type: 'single',
        options: [
          {
            label: 'Yes',
            value: 'yes',
            verdict: 'er',
            ruleId: 'rf_severe_respiratory_distress',
            reason: 'These are signs of severe breathing distress — call 112 or go to the nearest ER immediately.',
          },
          { label: 'No', value: 'no', next: 'q2' },
        ],
      },
      q2: {
        text: 'Did this come on suddenly in the last hour, or has it built up gradually?',
        type: 'single',
        options: [
          {
            label: 'Suddenly, in the last hour',
            value: 'sudden',
            verdict: 'call_nurse',
            ruleId: 'new_onset_breathing',
            reason: 'Sudden new breathing difficulty needs a professional to check in on it today, even if it feels manageable right now.',
          },
          { label: 'Gradual, over hours or days', value: 'gradual', next: 'q3' },
        ],
      },
      q3: {
        text: 'Is this worse than her usual breathing, or a known condition acting up mildly the way it has before?',
        type: 'single',
        options: [
          {
            label: 'Worse than usual, or no known condition',
            value: 'worse',
            verdict: 'call_nurse',
            ruleId: 'breathing_worse_than_baseline',
            reason: 'A change from her normal breathing pattern is worth a same-day check from your nurse.',
          },
          {
            label: 'No, this is mild and familiar for her',
            value: 'baseline',
            verdict: 'monitor',
            ruleId: 'known_baseline_mild',
            reason: 'Keep monitoring at home and log it. Contact your nurse if it gets worse or stops feeling like her usual pattern.',
          },
        ],
      },
    },
  },

  fall: {
    label: 'Fall or injury',
    icon: '🦴',
    start: 'q1',
    nodes: {
      q1: {
        text: 'Did she lose consciousness, even briefly?',
        type: 'single',
        options: [
          {
            label: 'Yes',
            value: 'yes',
            verdict: 'er',
            ruleId: 'rf_loss_of_consciousness',
            reason: 'Any loss of consciousness after a fall needs emergency evaluation.',
          },
          { label: 'No', value: 'no', next: 'q2' },
        ],
      },
      q2: {
        text: 'Is she on blood thinners, and did she hit her head?',
        type: 'single',
        options: [
          {
            label: 'Yes to both',
            value: 'yes',
            verdict: 'er',
            ruleId: 'rf_bloodthinner_head_strike',
            reason: 'Blood thinners plus a head strike can mean serious internal bleeding that needs an ER check, even without obvious symptoms.',
          },
          { label: 'No, or not sure', value: 'no', next: 'q3' },
        ],
      },
      q3: {
        text: 'Can she bear weight and move the affected area normally?',
        type: 'single',
        options: [
          {
            label: 'No, something feels wrong',
            value: 'no',
            verdict: 'call_nurse',
            ruleId: 'cannot_bear_weight',
            reason: "Difficulty bearing weight or moving normally after a fall should be checked by a nurse the same day.",
          },
          { label: 'Yes, seems okay', value: 'yes', next: 'q4' },
        ],
      },
      q4: {
        text: 'Any visible injury or swelling, or has she fallen before this month?',
        type: 'single',
        options: [
          {
            label: 'Yes',
            value: 'yes',
            verdict: 'call_nurse',
            ruleId: 'visible_injury_or_recurrence',
            reason: 'Visible injury, or a repeat fall this month, is worth a same-day nurse check — repeated falls are a pattern worth catching early.',
          },
          {
            label: 'No, she seems completely fine',
            value: 'no',
            verdict: 'monitor',
            ruleId: 'minor_fall_no_red_flags',
            reason: 'Log this fall and keep an eye on her over the next 24 hours. Call your nurse if any pain, swelling, or new symptoms show up.',
          },
        ],
      },
    },
  },

  fever: {
    label: 'Fever or high temperature',
    icon: '🌡️',
    start: 'q1',
    nodes: {
      q1: {
        text: "What's her temperature, if you've measured it?",
        type: 'single',
        options: [
          {
            label: '39°C / 102.2°F or higher',
            value: 'high',
            verdict: 'call_nurse',
            ruleId: 'high_fever',
            reason: 'A fever this high in an older adult should be reviewed by your nurse today.',
          },
          { label: 'Between 38–39°C', value: 'mid', next: 'q2' },
          { label: "Under 38°C, or she just feels warm", value: 'low', next: 'q2' },
        ],
      },
      q2: {
        text: 'Any confusion, stiff neck, trouble breathing, or a new rash along with the fever?',
        type: 'single',
        options: [
          {
            label: 'Yes',
            value: 'yes',
            verdict: 'er',
            ruleId: 'rf_fever_with_red_flags',
            reason: 'Fever combined with any of these needs emergency assessment — please go to the ER or call 112.',
          },
          {
            label: 'No, just the fever',
            value: 'no',
            verdict: 'monitor',
            ruleId: 'mild_fever_no_red_flags',
            reason: 'A mild fever without other warning signs can usually be managed at home — fluids, a fever reducer, and re-check her temperature in a couple of hours. Contact your nurse if it climbs or she seems more unwell.',
          },
        ],
      },
    },
  },

  confusion: {
    label: 'Confusion or disorientation',
    icon: '🧠',
    start: 'q1_onset',
    nodes: {
      q1_onset: {
        text: 'Did this start suddenly (today or yesterday), or has it built up gradually over weeks?',
        type: 'single',
        options: [
          { label: 'Sudden, or comes and goes', value: 'sudden', next: 'q2_alertness' },
          {
            label: 'Gradual, over weeks',
            value: 'gradual',
            verdict: 'monitor',
            ruleId: 'gradual_default',
            reason: "Gradual change isn't an emergency pattern, but it's still worth mentioning to your nurse at your next check-in.",
          },
        ],
      },
      q2_alertness: {
        text: 'Right now, is she hard to wake up, or much less alert than usual?',
        type: 'single',
        options: [
          {
            label: 'Yes, very drowsy or hard to wake',
            value: 'yes',
            verdict: 'er',
            ruleId: 'rf_unresponsive',
            reason: 'Reduced alertness with sudden confusion can point to a stroke, severe infection, or a metabolic emergency — this needs an ER now.',
          },
          { label: "No, she's awake and responsive", value: 'no', next: 'q3_conversation' },
        ],
      },
      q3_conversation: {
        text: 'Can she follow a simple instruction or hold a short conversation right now?',
        type: 'single',
        options: [
          { label: 'No, seems very "off" or not making sense', value: 'no', next: 'q4_flags' },
          { label: 'Mostly — just seems a bit confused', value: 'mostly', next: 'q5_recurrence' },
        ],
      },
      q4_flags: {
        text: 'Any of these present right now? Select all that apply.',
        type: 'multi',
        options: [
          { label: 'Fever or feels hot', value: 'fever' },
          { label: 'New medication or dose change in the last 3 days', value: 'new_med' },
          { label: 'Not eating or drinking normally for 24h+', value: 'not_eating' },
          { label: 'Recent fall or head bump', value: 'fall_or_head' },
        ],
        resolve: (selected) => {
          if (selected.includes('fall_or_head')) {
            return {
              verdict: 'er',
              ruleId: 'rf_fall_head',
              reason: 'Confusion combined with a recent fall or head bump could mean a head injury — this needs to be checked at the ER.',
            }
          }
          if (selected.includes('fever') && selected.includes('new_med')) {
            return {
              verdict: 'call_nurse',
              ruleId: 'likely_infection_or_med_related',
              reason: 'Fever plus a recent medication change is a common, usually treatable cause of sudden confusion — but it needs a professional to assess today.',
            }
          }
          return {
            verdict: 'call_nurse',
            ruleId: 'unexplained_acute_confusion',
            reason: 'Unexplained sudden confusion always needs a professional to take a look, even without other symptoms present.',
          }
        },
      },
      q5_recurrence: {
        text: 'Has this happened before and resolved on its own within a day?',
        type: 'single',
        options: [
          {
            label: "Yes, and she's back to her normal self now",
            value: 'yes',
            verdict: 'monitor',
            ruleId: 'known_pattern_resolved',
            reason: 'Log this episode and keep watching over the next few hours. Call your nurse if it happens again or gets worse.',
          },
          {
            label: 'No, this is new',
            value: 'no',
            verdict: 'call_nurse',
            ruleId: 'new_mild_confusion',
            reason: 'Even mild new confusion is worth a same-day check from your nurse.',
          },
        ],
      },
    },
  },

  other: {
    label: 'Something else',
    icon: '💬',
    start: 'q1',
    nodes: {
      q1: {
        text: 'Go ahead and describe it below — what are you noticing?',
        type: 'freetext',
        // No tree can cover everything typed here. Per the fail-safe rule,
        // anything outside the categories above defaults to call_nurse,
        // never monitor.
        verdict: 'call_nurse',
        ruleId: 'unclassified_symptom_default',
        reason: "This doesn't match one of the guided categories, so it's safest to have your nurse take a look — she'll review what you describe and respond within 2 hours.",
      },
    },
  },
}

export const symptomCategories = Object.entries(decisionTrees).map(([key, tree]) => ({
  key,
  label: tree.label,
  icon: tree.icon,
}))
