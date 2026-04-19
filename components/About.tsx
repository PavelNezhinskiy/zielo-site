export default function About() {
  return (
    <section id="o-firmie" className="py-24 lg:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: visual */}
          <div className="reveal relative order-2 lg:order-1">
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ background: 'linear-gradient(145deg, #f8fdf4 0%, #eef7e4 100%)', minHeight: '400px' }}
            >
              {/* Abstract decorative composition */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-60">
                  {/* Large background ring */}
                  <circle cx="200" cy="200" r="160" stroke="#61B01F" strokeWidth="1" strokeDasharray="8 8" opacity="0.3"/>
                  {/* Medium solid ring */}
                  <circle cx="200" cy="200" r="110" stroke="#01315C" strokeWidth="1" opacity="0.1"/>
                  {/* Inner filled circle */}
                  <circle cx="200" cy="200" r="60" fill="#61B01F" opacity="0.12"/>
                  {/* Z letter */}
                  <text x="172" y="220" fontFamily="serif" fontSize="56" fill="#61B01F" opacity="0.7">Z</text>
                  {/* Accent dots */}
                  <circle cx="200" cy="60" r="5" fill="#CAAE11"/>
                  <circle cx="340" cy="200" r="4" fill="#6AB2E4"/>
                  <circle cx="80" cy="280" r="3" fill="#61B01F"/>
                  {/* Lines */}
                  <line x1="200" y1="65" x2="200" y2="90" stroke="#CAAE11" strokeWidth="1" opacity="0.5"/>
                  <line x1="335" y1="200" x2="310" y2="200" stroke="#6AB2E4" strokeWidth="1" opacity="0.5"/>
                </svg>
              </div>

              {/* Founded badge */}
              <div className="absolute top-6 right-6 bg-white rounded-xl px-4 py-3 shadow-md">
                <div className="text-xs text-secondary/50 uppercase tracking-widest">Założona</div>
                <div className="font-display text-2xl text-secondary">2023</div>
              </div>

              {/* Team badge */}
              <div className="absolute bottom-6 left-6 bg-secondary text-white rounded-xl px-4 py-3">
                <div className="text-xs text-white/60 uppercase tracking-widest mb-1">Zespół</div>
                <div className="text-sm font-medium">Mały · Doświadczony</div>
              </div>
            </div>

            {/* Accent block */}
            <div
              className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl -z-10"
              style={{ background: '#f0f9e6' }}
            />
          </div>

          {/* Right: text */}
          <div className="order-1 lg:order-2">
            <div className="reveal flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-primary" />
              <span className="text-primary text-xs font-medium uppercase tracking-widest">O nas</span>
            </div>

            <h2 className="reveal font-display text-secondary mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15 }}>
              Kim jesteśmy
            </h2>

            <div className="reveal space-y-4 text-secondary/65 leading-relaxed" style={{ fontSize: '1.05rem' }}>
              <p>
                ZIELO to niewielki zespół specjalistów z dużym doświadczeniem praktycznym.
              </p>
              <p>
                W 2023 roku połączyliśmy siły, aby robić ogrody inaczej — szybciej, uważniej i bez zbędnej biurokracji.
              </p>
              <p className="font-medium text-secondary/80">
                Świadomie pozostajemy małym zespołem — dzięki temu szybciej reagujemy, kontrolujemy jakość i jesteśmy bliżej klienta.
              </p>
            </div>

            <div className="reveal mt-10 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-medium text-secondary">Warszawa</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span className="text-sm font-medium text-secondary">Do 50 km</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3">
                <div className="w-2 h-2 rounded-full bg-accent-light" />
                <span className="text-sm font-medium text-secondary">Od 2023</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
