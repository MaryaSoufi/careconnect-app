import { useState } from 'react'
import { ToastProvider } from '../context/ToastContext'
import NurseHeader from './NurseHeader'
import QueueView from './QueueView'
import FamilyDetailView from './FamilyDetailView'

function NurseShell({ onSwitchMode }) {
  const [openFamilyId, setOpenFamilyId] = useState(null)
  const view = openFamilyId ? 'family' : 'queue'

  return (
    <div className="page-backdrop min-h-screen bg-offwhite">
      <NurseHeader view={view} onBack={() => setOpenFamilyId(null)} onSwitchMode={onSwitchMode} />
      {view === 'queue' ? (
        <QueueView onOpenFamily={setOpenFamilyId} />
      ) : (
        <FamilyDetailView familyId={openFamilyId} />
      )}
    </div>
  )
}

export default function NurseApp({ onSwitchMode }) {
  return (
    <ToastProvider>
      <NurseShell onSwitchMode={onSwitchMode} />
    </ToastProvider>
  )
}
