import TopNav from '../components/TopNav'
import { useToast } from '../context/ToastContext'
import { SunDoodle } from '../components/Doodles'

const FAMILY_MEMBERS = [
  {
    initials: 'JJ',
    gradient: 'from-sage-mid to-sage-dark',
    name: 'Joanna J.',
    isYou: true,
    role: 'Primary caregiver · Berlin',
    status: 'Last active: Now',
  },
  {
    initials: 'MJ',
    gradient: 'from-sky to-[#3D5F7E]',
    name: 'Michael J.',
    role: 'Brother · Hamburg',
    status: 'Last active: 2 hrs ago',
    notifyName: 'Michael',
  },
  {
    initials: 'SJ',
    gradient: 'from-berry to-plum',
    name: 'Sophie J.',
    role: 'Sister · Munich',
    status: 'Last active: Yesterday',
    notifyName: 'Sophie',
  },
]

const ACTIVITY = [
  { icon: '💬', iconBg: 'bg-sage', title: 'Michael viewed the weekly summary', sub: '2 hours ago' },
  {
    icon: '📄',
    iconBg: 'bg-amber-light',
    title: 'Sophie commented on ankle swelling entry',
    sub: 'Yesterday · "Should we ask the nurse about this?"',
  },
]

export default function FamilyScreen() {
  const { showToast } = useToast()

  return (
    <>
      <TopNav eyebrow="Shared care" title="Family 👨‍👩‍👧" />
      <div className="screen-content flex-1 overflow-y-auto pb-[100px]">
        <div className="px-5 pt-1">
          <div className="relative mb-4 overflow-hidden rounded-card bg-gradient-to-br from-amber to-terracotta p-[18px] pr-20 text-white">
            <SunDoodle className="pointer-events-none absolute -bottom-4 -right-3 h-24 w-24" />
            <h3 className="font-display mb-1 text-base font-semibold">📄 Weekly summary ready</h3>
            <p className="mb-3 text-xs opacity-90">
              Your mum's care report for this week is ready to share. 7 log entries, 1 nurse reply.
            </p>
            <button
              onClick={() => showToast('Summary shared with your family! 📨')}
              className="rounded-full bg-white px-[18px] py-2 text-xs font-bold text-terracotta"
            >
              Share with family
            </button>
          </div>

          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wide text-ink-light">
            Family members
          </div>

          {FAMILY_MEMBERS.map((m) => (
            <div key={m.name} className="mb-2.5 flex items-center gap-3.5 rounded-card border border-hairline bg-white p-4 shadow-card">
              <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${m.gradient} font-display text-base font-semibold text-white`}>
                {m.initials}
              </div>
              <div className="flex-1">
                <h4 className="font-display text-sm font-semibold text-ink">
                  {m.name}{' '}
                  {m.isYou && (
                    <span className="inline-block -rotate-3 rounded-full bg-sage px-1.5 py-0.5 text-[10px] text-sage-dark">
                      You
                    </span>
                  )}
                </h4>
                <div className="mt-0.5 text-[11px] text-ink-light">{m.role}</div>
                <div className="mt-1 text-xs text-ink-mid">{m.status}</div>
              </div>
              {m.notifyName && (
                <button
                  onClick={() => showToast(`Message sent to ${m.notifyName} 💬`)}
                  className="rounded-card-sm bg-peach px-3 py-2 text-xs font-semibold text-ink"
                >
                  Notify
                </button>
              )}
            </div>
          ))}

          <button
            onClick={() => showToast('Invite link copied! 📋')}
            className="flex w-full items-center justify-center gap-2 rounded-card border-2 border-dashed border-sage-light bg-white py-4 text-sm font-semibold text-sage-dark transition-colors hover:bg-sage"
          >
            <span>+</span> Invite another family member
          </button>
        </div>

        <div className="mt-5 px-5">
          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wide text-ink-light">
            Recent family activity
          </div>
          {ACTIVITY.map((item) => (
            <div key={item.title} className="mb-2 flex items-start gap-3 rounded-card-sm border border-hairline bg-white p-3.5 shadow-card">
              <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-base ${item.iconBg}`}>
                {item.icon}
              </div>
              <div>
                <h5 className="text-[13px] font-semibold text-ink">{item.title}</h5>
                <p className="mt-0.5 text-[11px] text-ink-light">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
