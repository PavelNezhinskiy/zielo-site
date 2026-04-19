const reasons = [
  {
    label: 'Szybko',
    desc: 'Odpowiadamy sprawnie i nie opóźniamy startu prac',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: 'Elastycznie',
    desc: 'Dostosowujemy się do zadań, terminów i formy współpracy',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: 'Stabilnie',
    desc: 'Utrzymujemy wysoki poziom jakości na każdym obiekcie',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: 'Kompleksowo',
    desc: 'Realizujemy cały zakres prac bez zbędnych podwykonawców',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export default function WhyZielo() {
  return (
    <section id="dlaczego-zielo" className="py-24 lg:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="reveal flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            <span className="text-primary text-xs font-medium uppercase tracking-widest">Wartości</span>
            <span className="w-8 h-px bg-primary" />
          </div>
          <h2 className="reveal font-display text-secondary" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15 }}>
            Dlaczego z nami jest prościej
          </h2>
        </div>

        {/* Reasons grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <div
              key={r.label}
              className={`reveal reveal-delay-${i + 1} group relative p-6 rounded-2xl border border-gray-100 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5`}
            >
              {/* Background on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative">
                {/* Icon */}
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {r.icon}
                </div>

                {/* Content */}
                <h3 className="font-display text-secondary text-xl mb-2">{r.label}</h3>
                <p className="text-secondary/55 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust banner */}
        <div className="reveal mt-16 rounded-2xl overflow-hidden" style={{ background: '#f8fdf4' }}>
          <div className="flex flex-col lg:flex-row">
            <div className="flex-1 p-8 lg:p-10">
              <h3 className="font-display text-secondary text-2xl mb-3">Liczy się dla nas efekt na lata</h3>
              <p className="text-secondary/60 leading-relaxed max-w-lg">
                Budujemy długoterminowe relacje. Dlatego zależy nam, aby teren wyglądał dobrze nie tylko od razu po wykonaniu prac, ale także po czasie.
              </p>
            </div>
            <div
              className="lg:w-64 flex items-center justify-center p-8 lg:p-10"
              style={{ background: 'linear-gradient(135deg, #61B01F, #4d9018)' }}
            >
              <div className="text-center">
                <div className="font-display text-white text-5xl mb-1">∞</div>
                <div className="text-white/80 text-sm">Długoterminowo</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
