const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 22V12h6v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Utrzymanie terenu',
    desc: 'Regularna obsługa, koszenie, kontrola stanu',
    color: '#61B01F',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M12 22V12M12 12C12 8 8 4 4 4s5 5 8 8zM12 12c0-4 4-8 8-8s-5 5-8 8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Trawniki',
    desc: 'Zakładanie, regeneracja, pielęgnacja',
    color: '#61B01F',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M12 2v6M12 2C9 2 6 5 6 8c0 4 6 8 6 14 0-6 6-10 6-14 0-3-3-6-6-6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="8" r="2" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    title: 'Systemy nawadniania',
    desc: 'Instalacja, serwis i regulacja',
    color: '#6AB2E4',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M6 3l-3 3 3 3M18 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Prace porządkowe',
    desc: 'Usuwanie drzew, oczyszczanie terenów',
    color: '#CAAE11',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 9h18M9 9v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Ogrodzenia i tarasy',
    desc: 'Montaż i wykonanie',
    color: '#01315C',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Ogród od podstaw',
    desc: 'Projekt i realizacja',
    color: '#61B01F',
  },
]

export default function Services() {
  return (
    <section id="uslugi" className="py-24 lg:py-32" style={{ background: '#f8fafb' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="reveal flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary" />
            <span className="text-primary text-xs font-medium uppercase tracking-widest">Usługi</span>
          </div>
          <h2 className="reveal font-display text-secondary mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15 }}>
            Wszystko dla ogrodu —
            <br />w jednych rękach
          </h2>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${Math.min(i + 1, 6)} service-card bg-white rounded-2xl p-6 border border-gray-100 cursor-default`}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${service.color}15`, color: service.color }}
              >
                {service.icon}
              </div>
              <h3 className="font-display text-secondary text-lg mb-1">{service.title}</h3>
              <p className="text-secondary/55 text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA card */}
        <div className="reveal rounded-2xl p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
          style={{ background: 'linear-gradient(135deg, #01315C 0%, #01315C 70%, #0a4a7a 100%)' }}
        >
          <div>
            <p className="text-white font-display text-xl lg:text-2xl mb-1">Nie znalazłeś swojej usługi?</p>
            <p className="text-white/60 text-sm">Realizujemy niestandardowe zadania i kompleksowe projekty.</p>
          </div>
          <a
            href="#kontakt"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-primary text-white px-6 py-3.5 rounded-xl font-medium hover:bg-[#4d9018] transition-colors"
          >
            Zostaw zgłoszenie
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
