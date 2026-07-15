export const triageData = {
  'chest-pain': {
    level: 'er',
    icon: '🚨',
    title: 'Go to the ER now',
    msg: 'Chest pain can be serious and needs immediate medical attention. Call 112 or go to the nearest emergency room right away. We have also notified Nurse Sandra.',
    label: '💛 Chest pain or tightness',
  },
  breathing: {
    level: 'er',
    icon: '🚨',
    title: 'Call emergency services',
    msg: 'Difficulty breathing needs urgent attention. Call 112 immediately. Do not wait to see if it improves on its own.',
    label: '💨 Trouble breathing',
  },
  fall: {
    level: 'call',
    icon: '📞',
    title: 'Call Nurse Sandra',
    msg: 'A fall needs to be assessed. Before moving her, check for pain, swelling, or cuts. Then message Nurse Sandra — she will call you back within 30 minutes.',
    label: '🦴 Fall or injury',
  },
  fever: {
    level: 'monitor',
    icon: '🌡️',
    title: 'Monitor at home',
    msg: 'A mild fever under 38.5°C can be managed at home. Give plenty of fluids and a fever reducer. Check temperature again in 2 hours. If it rises above 39°C, contact Nurse Sandra.',
    label: '🌡️ Fever or high temperature',
  },
  confused: {
    level: 'call',
    icon: '📞',
    title: 'Message Nurse Sandra now',
    msg: 'Sudden confusion in elderly people can have many causes. Do not leave her alone. Message Sandra right now — this needs professional assessment today.',
    label: '🧠 Confusion or disorientation',
  },
  other: {
    level: 'monitor',
    icon: '💬',
    title: 'Describe it to Sandra',
    msg: 'Go ahead and type out the symptom below. Nurse Sandra will review and respond within 2 hours with advice.',
    label: '💬 Something else',
  },
}

export const triageOptions = Object.keys(triageData).map((key) => ({
  key,
  label: triageData[key].label,
}))
