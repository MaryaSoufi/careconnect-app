// Static preview-only rows so the queue doesn't look like a single-family
// tool. These are NOT backed by Supabase — Sandra's real, live-data family
// in this demo is "Johnes" (src/nurse/QueueView.jsx). A production build
// would replace this with every family actually assigned to the nurse.
export const mockFamilies = [
  {
    id: 'weber',
    initials: 'AW',
    name: 'Weber Family',
    recipient: "Anna Weber's father",
    pendingLog: 1,
    unreadMessages: 0,
    lastActivity: '4 hours ago',
  },
  {
    id: 'klein',
    initials: 'TK',
    name: 'Klein Family',
    recipient: "Tobias Klein's grandmother",
    pendingLog: 0,
    unreadMessages: 2,
    lastActivity: 'Yesterday',
  },
]
