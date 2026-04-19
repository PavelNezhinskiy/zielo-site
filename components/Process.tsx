const steps = [
  { num: '01', label: 'Zostawiasz zgłoszenie' },
  { num: '02', label: 'Oceniamy teren' },
  { num: '03', label: 'Proponujemy rozwiązanie i koszt' },
  { num: '04', label: 'Realizujemy prace' },
  { num: '05', label: 'Dbamy o efekt' },
]

export default function Process() {
  return (
    <section id="proces" className="py-24 lg:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <div className="reveal flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-primary" />
              <span className="text-primary text-xs font-medium uppercase tracking-widest">Jak działamy</span>
            </div>
            <h2 className="reveal font-display text-secondary mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15 }}>
              Prosty proces
            </h2>
            <p className="reveal text-secondary/55 mb-10 leading-relaxed">
              Bez zbędnych formalności i skomplikowanych etapów
            </p>

            <a
              href="#kontakt"
              className="reveal btn-primary inline-block px-7 py-3.5 rounded-xl font-medium"
            >
              Uzyskaj konsultację
            </a>
          </div>

          {/* Right: steps */}
          <div className="relative">
            {/* Vertical connector line */}
            <div
              className="absolute left-[22px] top-6 bottom-6 w-px"
              style={{ background: 'linear-gradient(to bottom, #61B01F, #61B01F80, transparent)' }}
            />

            <div className="space-y-6">
              {steps.map((step, i) => (
                <div
                  key={step.num}
                  className={`reveal reveal-delay-${i + 1} flex items-start gap-5 group`}
                >
                  {/* Node */}
                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-11 h-11 rounded-full border-2 border-primary bg-white flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                      <span className="font-display text-primary text-sm group-hover:text-white transition-colors duration-300">
                        {step.num}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="pt-2.5">
                    <p className="font-medium text-secondary text-base">{step.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
