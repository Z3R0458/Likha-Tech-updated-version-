import { useState } from 'react'
import { useCitizenTheme } from '../../../hooks/useCitizenTheme'
import { useAppController, useAppState } from '../../../context/AppContext'
import { GlassCard } from '../../components/citizen/ui/GlassCard'

export function CitizenSettingsPage() {
  const app = useAppState()
  const controller = useAppController()
  const { theme, toggleTheme, isDark } = useCitizenTheme()

  const [fullName, setFullName] = useState(app.session?.fullName ?? '')
  const [email, setEmail] = useState(app.session?.email ?? '')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [emergencyContact, setEmergencyContact] = useState('')
  const [notifEmail, setNotifEmail] = useState(true)
  const [notifSms, setNotifSms] = useState(true)
  const [notifPush, setNotifPush] = useState(true)
  const [shareLocation, setShareLocation] = useState(true)
  const [publicProfile, setPublicProfile] = useState(false)

  const saveProfile = () => {
    controller.showToast('Profile updated', 'Your profile changes have been saved.')
  }

  const savePassword = () => {
    if (newPassword.length < 8) {
      controller.showToast('Invalid password', 'New password must be at least 8 characters.', true)
      return
    }
    controller.showToast('Password changed', 'Your password has been updated securely.')
    setCurrentPassword('')
    setNewPassword('')
  }

  return (
    <div className="max-w-[800px] mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-wide text-citizen-text">Settings</h1>
        <p className="text-citizen-muted text-sm mt-1">Manage your account, preferences, and privacy.</p>
      </div>

      <GlassCard className="p-6" hover={false}>
        <h2 className="font-display font-bold text-sm tracking-widest uppercase mb-4">Edit Profile</h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="fullname" className="block text-xs font-semibold uppercase tracking-widest text-citizen-muted mb-1.5">Full Name</label>
            <input id="fullname" value={fullName} onChange={(e) => setFullName(e.target.value)} className="citizen-input w-full px-3 py-2.5 rounded-lg text-sm" />
          </div>
          <div>
            <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-widest text-citizen-muted mb-1.5">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="citizen-input w-full px-3 py-2.5 rounded-lg text-sm" />
          </div>
          <button type="button" onClick={saveProfile} className="px-5 py-2.5 rounded-lg bg-emergency-red text-white text-sm font-semibold hover:bg-emergency-red-dark transition-colors">
            Save Profile
          </button>
        </div>
      </GlassCard>

      <GlassCard className="p-6" hover={false}>
        <h2 className="font-display font-bold text-sm tracking-widest uppercase mb-4">Change Password</h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="current-pw" className="block text-xs font-semibold uppercase tracking-widest text-citizen-muted mb-1.5">Current Password</label>
            <input id="current-pw" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="citizen-input w-full px-3 py-2.5 rounded-lg text-sm" />
          </div>
          <div>
            <label htmlFor="new-pw" className="block text-xs font-semibold uppercase tracking-widest text-citizen-muted mb-1.5">New Password</label>
            <input id="new-pw" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="citizen-input w-full px-3 py-2.5 rounded-lg text-sm" />
          </div>
          <button type="button" onClick={savePassword} className="px-5 py-2.5 rounded-lg bg-navy-dark text-white text-sm font-semibold hover:opacity-90 transition-opacity">
            Update Password
          </button>
        </div>
      </GlassCard>

      <GlassCard className="p-6" hover={false}>
        <h2 className="font-display font-bold text-sm tracking-widest uppercase mb-4">Emergency Contacts</h2>
        <div>
          <label htmlFor="ec-contact" className="block text-xs font-semibold uppercase tracking-widest text-citizen-muted mb-1.5">Primary Emergency Contact</label>
          <input id="ec-contact" type="tel" value={emergencyContact} onChange={(e) => setEmergencyContact(e.target.value)} placeholder="+63 9XX XXX XXXX" className="citizen-input w-full px-3 py-2.5 rounded-lg text-sm" />
        </div>
      </GlassCard>

      <GlassCard className="p-6" hover={false}>
        <h2 className="font-display font-bold text-sm tracking-widest uppercase mb-4">Notification Preferences</h2>
        <div className="space-y-3">
          {[
            { label: 'Email notifications', state: notifEmail, set: setNotifEmail },
            { label: 'SMS alerts', state: notifSms, set: setNotifSms },
            { label: 'Push notifications', state: notifPush, set: setNotifPush },
          ].map((item) => (
            <label key={item.label} className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-citizen-text">{item.label}</span>
              <button
                type="button"
                role="switch"
                aria-checked={item.state}
                onClick={() => item.set(!item.state)}
                className={`relative w-11 h-6 rounded-full transition-colors ${item.state ? 'bg-emergency-red' : 'bg-citizen-surface border border-citizen-border'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${item.state ? 'translate-x-5' : ''}`} />
              </button>
            </label>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-6" hover={false}>
        <h2 className="font-display font-bold text-sm tracking-widest uppercase mb-4">Privacy Settings</h2>
        <div className="space-y-3">
          {[
            { label: 'Share location during emergencies', state: shareLocation, set: setShareLocation },
            { label: 'Public profile visibility', state: publicProfile, set: setPublicProfile },
          ].map((item) => (
            <label key={item.label} className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-citizen-text">{item.label}</span>
              <button
                type="button"
                role="switch"
                aria-checked={item.state}
                onClick={() => item.set(!item.state)}
                className={`relative w-11 h-6 rounded-full transition-colors ${item.state ? 'bg-emergency-red' : 'bg-citizen-surface border border-citizen-border'}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${item.state ? 'translate-x-5' : ''}`} />
              </button>
            </label>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-6" hover={false}>
        <h2 className="font-display font-bold text-sm tracking-widest uppercase mb-4">Appearance</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-citizen-text font-medium">Dark Mode</p>
            <p className="text-xs text-citizen-muted mt-0.5">Currently: {theme} mode</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            onClick={toggleTheme}
            className={`relative w-11 h-6 rounded-full transition-colors ${isDark ? 'bg-emergency-red' : 'bg-citizen-surface border border-citizen-border'}`}
          >
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${isDark ? 'translate-x-5' : ''}`} />
          </button>
        </div>
      </GlassCard>
    </div>
  )
}
