export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #01315C 0%, #01315C 55%, #0a4a7a 100%)' }}
    >
      {/* Geometric background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large circle */}
        <div
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #61B01F 0%, transparent 70%)' }}
        />
        {/* Small accent circle */}
        <div
          className="absolute bottom-20 left-1/4 w-[300px] h-[300px] rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #6AB2E4 0%, transparent 70%)' }}
        />
        {/* Thin diagonal line */}
        <div
          className="absolute top-0 right-[35%] w-px h-full opacity-10"
          style={{ background: 'linear-gradient(to bottom, transparent, #61B01F, transparent)' }}
        />
        {/* Grid dots */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* Accent bar — top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-primary" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 pt-28 pb-24 lg:pt-36 lg:pb-32">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 mb-6 animate-fade-in">
            <span className="w-8 h-px bg-primary" />
            <span className="text-primary text-xs font-medium uppercase tracking-widest">
              Warszawa i okolice · do 50 km
            </span>
          </div>

          {/* Main heading */}
          <h1 className="font-display text-white mb-6 animate-fade-in-up" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1.1 }}>
            ZIELO — zieleń
            <br />
            <span style={{ color: '#61B01F' }}>bez trosk</span>
          </h1>

          {/* Subheading */}
          <p
            className="text-white/70 mb-3 font-light animate-fade-in-up"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', lineHeight: 1.6, animationDelay: '0.15s' }}
          >
            Kompleksowa opieka nad ogrodami i terenami zielonymi
          </p>
          <p
            className="text-white/50 mb-10 font-light animate-fade-in-up"
            style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)', animationDelay: '0.2s' }}
          >
            Pracujemy szybko, dokładnie i z dbałością o detale
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <a
              href="#kontakt"
              className="btn-primary inline-block text-center px-8 py-4 rounded-xl text-base font-medium"
            >
              Uzyskaj konsultację
            </a>
            <a
              href="#uslugi"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white/80 border border-white/20 hover:border-white/50 hover:text-white transition-all text-base font-medium"
            >
              Nasze usługi
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          {/* Stats / trust signals */}
          <div
            className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-white/10 animate-fade-in-up"
            style={{ animationDelay: '0.45s' }}
          >
            {[
              { num: '2023', label: 'Rok założenia' },
              { num: '50 km', label: 'Zasięg działania' },
              { num: '6', label: 'Zakresów usług' },
            ].map((item) => (
              <div key={item.num}>
                <div className="font-display text-2xl text-white">{item.num}</div>
                <div className="text-white/40 text-xs mt-0.5 tracking-wide">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
          <path d="M0 60V30C360 60 720 0 1080 30C1260 45 1380 35 1440 30V60H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
