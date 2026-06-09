const quickLinks = [
  { href: '#home', label: 'Home' },
  { href: '#features', label: 'Features' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

const emergencyContacts = [
  { label: 'Police', number: '911' },
  { label: 'Fire', number: '911' },
  { label: 'Ambulance', number: '911' },
  { label: 'Disaster', number: '1-800-DISASTER' },
]

const socialLinks = [
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'Twitter', href: 'https://twitter.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
]

export function LandingFooter() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-navy-dark border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <p className="font-display text-2xl font-black text-white mb-4">
              RAPID<span className="text-emergency-red">AID</span>
            </p>
            <p className="text-sm text-white/50 leading-relaxed">
              Intelligent emergency response management for governments, responders, and communities.
            </p>
          </div>

          <div>
            <h3 className="font-display font-bold text-white tracking-wider uppercase text-sm mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-white/50 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-white tracking-wider uppercase text-sm mb-4">Emergency Contacts</h3>
            <ul className="space-y-2">
              {emergencyContacts.map((c) => (
                <li key={c.label}>
                  <a href={`tel:${c.number.replace(/[^0-9+]/g, '')}`} className="text-sm text-white/50 hover:text-emergency-red transition-colors">
                    {c.label}: <span className="text-white/70">{c.number}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-white tracking-wider uppercase text-sm mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-white transition-colors text-sm font-medium"
                  aria-label={s.label}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} RapidAid Emergency Response Management System. All rights reserved.
          </p>
          <p className="text-xs text-white/40 font-display tracking-widest uppercase">
            Saving Lives Through Technology
          </p>
        </div>
      </div>
    </footer>
  )
}
