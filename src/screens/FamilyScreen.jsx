import TopNav from '../components/TopNav'
import { useToast } from '../context/ToastContext'
import { SunDoodle } from '../components/Doodles'

const FAMILY_MEMBERS = [
  {
    initials: 'JJ',
    gradient: 'from-teal-mid to-teal',
    name: 'Joanna J.',
    isYou: true,
    role: 'Primary caregiver · Berlin',
    status: 'Last active: Now',
  },
  {
    initials: 'MJ',
    gradient: 'from-sage to-teal-mid',
    name: 'Michael J.',
    role: 'Brother · Hamburg',
    status: 'Last active: 2 hrs ago',
    notifyName: 'Michael',
  },
  {
    initials: 'SJ',
    gradient: 'from-teal to-teal-mid',
    name: 'Sophie J.',
    role: 'Sister · Munich',
    status: 'Last active: Yesterday',
    notifyName: 'Sophie',
  },
]

const ACTIVITY = [
  { icon: '💬', title: 'Michael viewed the weekly summary', sub: '2 hours ago' },
  {
    icon: '📄',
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
          <div className="relative mb-4 overflow-hidden rounded-card bg-teal p-[18px] pr-20 text-white">
            <SunDoodle className="pointer-events-none absolute -bottom-4 -right-3 h-24 w-24" />
            <h3 className="mb-1 text-base font-semibold">📄 Weekly summary ready</h3>
            <p className="mb-3 text-xs opacity-85">
              Your mum's care report for this week is ready to share. 7 log entries, 1 nurse reply.
            </p>
            <button
              onClick={() => showToast('Summary shared with your family! 📨')}
              className="min-h-touch rounded-full bg-amber px-[18px] text-xs font-bold text-teal"
            >
              Share with family
            </button>
          </div>

          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wide text-teal">Family members</div>

          {FAMILY_MEMBERS.map((m) => (
            <div key={m.name} className="mb-2.5 flex items-center gap-3.5 rounded-card border border-hairline bg-white p-4 shadow-card">
              <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${m.gradient} text-base font-semibold text-white`}>
                {m.initials}
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-teal">
                  {m.name}{' '}
                  {m.isYou && (
                    <span className="inline-block rounded-full bg-sage-tint px-1.5 py-0.5 text-[10px] text-teal">You</span>
                  )}
                </h4>
                <div className="mt-0.5 text-[11px] text-teal">{m.role}</div>
                <div className="mt-1 text-xs text-teal">{m.status}</div>
              </div>
              {m.notifyName && (
                <button
                  onClick={() => showToast(`Message sent to ${m.notifyName} 💬`)}
                  className="min-h-touch rounded-card-sm bg-sage-tint px-3 text-xs font-semibold text-teal"
                >
                  Notify
                </button>
              )}
            </div>
          ))}

          <button
            onClick={() => showToast('Invite link copied! 📋')}
            className="flex min-h-touch w-full items-center justify-center gap-2 rounded-card border-2 border-dashed border-teal-mid bg-white text-sm font-semibold text-teal transition-colors hover:bg-sage-tint"
          >
            <span>+</span> Invite another family member
          </button>
        </div>

        <div className="mt-5 px-5">
          <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-wide text-teal">
            Recent family activity
          </div>
          {ACTIVITY.map((item) => (
            <div key={item.title} className="mb-2 flex items-start gap-3 rounded-card-sm border border-hairline bg-white p-3.5 shadow-card">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-sage-tint text-base">
                {item.icon}
              </div>
              <div>
                <h5 className="text-[13px] font-semibold text-teal">{item.title}</h5>
                <p className="mt-0.5 text-[11px] text-teal">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
