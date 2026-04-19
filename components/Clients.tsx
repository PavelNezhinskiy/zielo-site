const clients = [
  {
    title: 'Zarządcy nieruchomości i deweloperzy',
    desc: 'Przejmujemy regularną opiekę i utrzymanie terenów zielonych',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    accent: '#61B01F',
  },
  {
    title: 'Partnerzy i podwykonawcy',
    desc: 'Współpracujemy jako rzetelny podwykonawca przy projektach i etapach prac',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    accent: '#6AB2E4',
  },
  {
    title: 'Klienci prywatni',
    desc: 'Pomagamy stworzyć i utrzymać zadbany ogród bez zbędnych problemów',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    accent: '#CAAE11',
  },
]

export default function Clients() {
  return (
    <section id="klienci" className="py-24 lg:py-32" style={{ background: '#f8fafb' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-xl mb-14">
          <div className="reveal flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            <span className="text-primary text-xs font-medium uppercase tracking-widest">Klienci</span>
          </div>
          <h2 className="reveal font-display text-secondary" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15 }}>
            Nasi klienci
          </h2>
        </div>

        {/* Client cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {clients.map((c, i) => (
            <div
              key={c.title}
              className={`reveal reveal-delay-${i + 1} bg-white rounded-2xl p-7 border border-gray-100`}
              style={{ borderTop: `3px solid ${c.accent}` }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: `${c.accent}15`, color: c.accent }}
              >
                {c.icon}
              </div>
              <h3 className="font-display text-secondary text-xl mb-3 leading-snug">{c.title}</h3>
              <p className="text-secondary/55 text-sm leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
