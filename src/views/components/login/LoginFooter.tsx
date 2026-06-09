const footerLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Help Center', href: '#' },
  { label: 'Contact Support', href: '#' },
]

export function LoginFooter() {
  return (
    <footer className="login-footer px-4 sm:px-6 py-4" aria-label="Login page footer">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-login-muted">
          © {new Date().getFullYear()} RapidAid. All rights reserved.
        </p>
        <nav aria-label="Footer links" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs text-login-muted hover:text-login-text transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
