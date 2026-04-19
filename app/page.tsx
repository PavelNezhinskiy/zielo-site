import Nav from '@/components/Nav'
import FadeIn from '@/components/FadeIn'
import ContactForm from '@/components/ContactForm'

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5 text-[#61B01F]">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: 'Utrzymanie terenu',
    desc: 'Regularna obsługa, koszenie, kontrola stanu',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5 text-[#61B01F]">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20M2 12h20"/>
      </svg>
    ),
    title: 'Trawniki',
    desc: 'Zakładanie, regeneracja, pielęgnacja',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5 text-[#61B01F]">
        <path d="M12 22V12m0 0C12 6 6 2 6 2s1 5 6 10zm0 0c0-6 6-10 6-10s-1 5-6 10z"/>
      </svg>
    ),
    title: 'Systemy nawadniania',
    desc: 'Instalacja, serwis i regulacja',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5 text-[#61B01F]">
        <polyline points="3 6 5 6 21 6"/>
        <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
      </svg>
    ),
    title: 'Prace porządkowe',
    desc: 'Usuwanie drzew, oczyszczanie terenów',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5 text-[#61B01F]">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M3 9h18M9 21V9"/>
      </svg>
    ),
    title: 'Ogrodzenia i tarasy',
    desc: 'Montaż i wykonanie',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5 text-[#61B01F]">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Ogród od podstaw',
    desc: 'Projekt i realizacja',
  },
]

const why = [
  { num: '01', title: 'Szybko', desc: 'Odpowiadamy sprawnie i nie opóźniamy startu prac', accent: false },
  { num: '02', title: 'Elastycznie', desc: 'Dostosowujemy się do zadań, terminów i formy współpracy', accent: false },
  { num: '03', title: 'Stabilnie', desc: 'Utrzymujemy wysoki poziom jakości na każdym obiekcie', accent: false },
  { num: '04', title: 'Kompleksowo', desc: 'Realizujemy cały zakres prac bez zbędnych podwykonawców', accent: true },
]

const clients = [
  { color: '#61B01F', label: 'Zarządcy i deweloperzy', title: 'Zarządcy nieruchomości i deweloperzy', desc: 'Przejmujemy regularną opiekę i utrzymanie terenów zielonych' },
  { color: '#CAAE11', label: 'Partnerzy', title: 'Partnerzy i podwykonawcy', desc: 'Współpracujemy jako rzetelny podwykonawca przy projektach i etapach prac' },
  { color: '#6AB2E4', label: 'Prywatni', title: 'Klienci prywatni', desc: 'Pomagamy stworzyć i utrzymać zadbany ogród bez zbędnych problemów' },
]

const steps = [
  'Zostawiasz zgłoszenie',
  'Oceniamy teren',
  'Proponujemy rozwiązanie i koszt',
  'Realizujemy prace',
  'Dbamy o efekt',
]

export default function Home() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section id="hero" className="min-h-screen flex items-center relative overflow-hidden pt-16 px-6 md:px-10">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0"
            style={{backgroundImage:'linear-gradient(rgba(97,176,31,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(97,176,31,0.05) 1px,transparent 1px)',backgroundSize:'60px 60px'}}
          />
          <div className="absolute right-[-10vw] top-1/2 -translate-y-1/2 w-[55vmin] h-[55vmin] rounded-full"
            style={{background:'radial-gradient(circle,rgba(97,176,31,0.08) 0%,transparent 70%)',border:'1px solid rgba(97,176,31,0.12)'}}
          />
          <div className="absolute right-[-5vw] top-1/2 -translate-y-1/2 w-[40vmin] h-[40vmin] rounded-full"
            style={{border:'1px solid rgba(97,176,31,0.08)'}}
          />
        </div>
        <div className="max-w-6xl mx-auto w-full relative z-10">
          <FadeIn>
            <span className="inline-block bg-[#f0f8e6] text-[#61B01F] text-xs font-medium tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
              Warszawa i okolice · do 50 km
            </span>
            <h1 className="font-serif text-5xl md:text-7xl text-[#01315C] leading-[1.05] tracking-tight max-w-2xl mb-5">
              ZIELO —<br />zieleń bez <em className="text-[#61B01F] not-italic">trosk</em>
            </h1>
            <p className="text-[#5a6e4a] text-lg leading-relaxed max-w-md mb-10 font-light">
              Kompleksowa opieka nad ogrodami i terenami zielonymi. Pracujemy szybko, dokładnie i z dbałością o detale.
            </p>
            <div className="flex flex-wrap gap-5 items-center">
              <a href="#contact" className="btn-primary">Uzyskaj konsultację</a>
              <a href="#services" className="text-[#01315C] text-[0.9375rem] border-b border-[#01315C]/30 pb-0.5 hover:text-[#61B01F] hover:border-[#61B01F] transition-colors duration-200">
                Nasze usługi
              </a>
            </div>
            <div className="flex gap-12 mt-16 pt-10 border-t border-[#61B01F]/15">
              <div><span className="font-serif text-4xl text-[#01315C] block leading-none">2023</span><span className="text-[#5a6e4a] text-sm mt-1 block">rok założenia</span></div>
              <div><span className="font-serif text-4xl text-[#01315C] block leading-none">50 km</span><span className="text-[#5a6e4a] text-sm mt-1 block">zasięg działania</span></div>
              <div><span className="font-serif text-4xl text-[#01315C] block leading-none">6+</span><span className="text-[#5a6e4a] text-sm mt-1 block">kategorii usług</span></div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 md:px-10 bg-[#f0f8e6]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <FadeIn>
            <span className="section-tag">O firmie</span>
            <h2 className="section-title">Kim jesteśmy</h2>
            <p className="text-[#5a6e4a] leading-relaxed font-light mb-4">
              ZIELO to niewielki zespół specjalistów z dużym doświadczeniem praktycznym.
              W 2023 roku połączyliśmy siły, aby robić ogrody inaczej.
            </p>
            <div className="border-l-4 border-[#61B01F] pl-5 my-6">
              <p className="text-[#01315C]">Szybciej, uważniej i bez zbędnej biurokracji.</p>
            </div>
            <p className="text-[#5a6e4a] leading-relaxed font-light">
              Świadomie pozostajemy małym zespołem — dzięki temu szybciej reagujemy,
              kontrolujemy jakość i jesteśmy bliżej klienta.
            </p>
          </FadeIn>
          <FadeIn delay={150}>
            <div className="relative aspect-square max-w-sm mx-auto hidden md:block">
              <div className="absolute inset-0 rounded-full" style={{border:'1px solid rgba(97,176,31,0.2)'}} />
              <div className="absolute inset-[15%] rounded-full" style={{border:'1px solid rgba(97,176,31,0.3)'}} />
              <div className="absolute inset-[30%] rounded-full flex items-center justify-center" style={{background:'rgba(97,176,31,0.06)',border:'1px solid rgba(97,176,31,0.4)'}}>
                <span className="font-serif text-5xl text-[#61B01F] opacity-70">23</span>
              </div>
              <div className="absolute w-2 h-2 rounded-full bg-[#61B01F] top-[5%] left-1/2 -translate-x-1/2" />
              <div className="absolute w-2 h-2 rounded-full bg-[#CAAE11] top-[25%] right-[8%]" />
              <div className="absolute w-2 h-2 rounded-full bg-[#6AB2E4] bottom-[12%] left-[15%]" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <span className="section-tag">Usługi</span>
            <h2 className="section-title">Wszystko dla ogrodu —<br />w jednych rękach</h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {services.map((s, i) => (
              <FadeIn key={s.title} delay={i * 60}>
                <article className="bg-white border border-[#61B01F]/12 rounded-2xl p-7 hover:-translate-y-1 hover:border-[#61B01F] hover:shadow-xl hover:shadow-green-500/10 transition-all duration-300 h-full">
                  <div className="w-10 h-10 rounded-xl bg-[#f0f8e6] flex items-center justify-center mb-5">
                    {s.icon}
                  </div>
                  <h3 className="font-medium text-[#01315C] mb-2">{s.title}</h3>
                  <p className="text-sm text-[#5a6e4a] leading-relaxed font-light">{s.desc}</p>
                </article>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={200}>
            <div className="mt-8 bg-[#f0f8e6] border border-dashed border-[#61B01F]/40 rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <p className="text-[#01315C] font-medium">Nie znalazłeś swojej usługi?</p>
                <p className="text-sm text-[#5a6e4a] mt-1 font-light">Realizujemy niestandardowe zadania i kompleksowe projekty.</p>
              </div>
              <a href="#contact" className="text-[#61B01F] font-medium text-[0.9375rem] whitespace-nowrap hover:opacity-80 transition-opacity">
                Zostaw zgłoszenie →
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* WHY */}
      <section id="why" className="py-24 px-6 md:px-10 bg-[#01315C]">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <span className="inline-block text-xs font-medium tracking-widest uppercase text-[#6AB2E4] mb-3">Dlaczego ZIELO</span>
            <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight tracking-tight mb-4">
              Dlaczego z nami jest prościej
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {why.map((w, i) => (
              <FadeIn key={w.title} delay={i * 80}>
                <div className="border border-white/10 rounded-2xl p-8 hover:border-[#6AB2E4]/40 transition-colors duration-200">
                  <span className="font-serif text-4xl text-[#61B01F]/40 block mb-4 leading-none">{w.num}</span>
                  <h3 className={`font-medium text-lg mb-2.5 ${w.accent ? 'text-[#6AB2E4]' : 'text-white'}`}>{w.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed font-light">{w.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section id="clients" className="py-24 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <span className="section-tag">Klienci</span>
            <h2 className="section-title">Nasi klienci</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {clients.map((c, i) => (
              <FadeIn key={c.title} delay={i * 80}>
                <div className="border border-[#61B01F]/12 rounded-2xl p-8" style={{borderTop:`3px solid ${c.color}`}}>
                  <span className="text-xs font-medium tracking-widest uppercase mb-3 block" style={{color:c.color}}>{c.label}</span>
                  <h3 className="font-medium text-[#01315C] text-[1.0625rem] mb-2">{c.title}</h3>
                  <p className="text-sm text-[#5a6e4a] leading-relaxed font-light">{c.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="py-24 px-6 md:px-10 bg-[#f0f8e6]">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-14">
              <span className="section-tag">Proces</span>
              <h2 className="section-title">Prosty proces</h2>
            </div>
          </FadeIn>
          <div className="relative">
            <div className="hidden md:block absolute top-5 left-10 right-10 h-px bg-gradient-to-r from-[#61B01F] to-[#61B01F]/30 z-0" />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
              {steps.map((step, i) => (
                <FadeIn key={step} delay={i * 80}>
                  <div className="text-center">
                    <div className="w-10 h-10 rounded-full bg-white border-2 border-[#61B01F] flex items-center justify-center mx-auto mb-4 text-sm font-medium text-[#61B01F]">
                      {i + 1}
                    </div>
                    <p className="text-sm text-[#5a6e4a] leading-snug font-light">{step}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
          <FadeIn delay={300}>
            <p className="text-center mt-10 text-sm text-[#5a6e4a] italic">Bez zbędnych formalności i skomplikowanych etapów</p>
          </FadeIn>
        </div>
      </section>

      {/* TRUST */}
      <section id="trust" className="py-24 px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <FadeIn>
            <span className="section-tag">Zaufanie</span>
            <h2 className="section-title">Liczy się dla nas efekt na lata</h2>
            <p className="text-[#5a6e4a] text-[1.0625rem] leading-relaxed font-light mt-4">
              Budujemy długoterminowe relacje. Dlatego zależy nam, aby teren wyglądał dobrze
              nie tylko od razu po wykonaniu prac, ale także po czasie.
            </p>
            <a href="#contact" className="btn-primary mt-8">Porozmawiaj z nami</a>
          </FadeIn>
          <FadeIn delay={150}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: '100%', lbl: 'zaangażowania', bg: 'bg-[#f0f8e6]', numColor: 'text-[#61B01F]' },
                { num: '50km', lbl: 'zasięg działania', bg: 'bg-[#01315C]/5', numColor: 'text-[#01315C]' },
                { num: '6+', lbl: 'usług w ofercie', bg: 'bg-[#01315C]/5', numColor: 'text-[#01315C]' },
                { num: '∞', lbl: 'dbałość o szczegóły', bg: 'bg-[#f0f8e6]', numColor: 'text-[#61B01F]' },
              ].map(b => (
                <div key={b.lbl} className={`${b.bg} rounded-xl p-6 text-center`}>
                  <span className={`font-serif text-4xl ${b.numColor} leading-none block`}>{b.num}</span>
                  <span className="text-sm text-[#5a6e4a] mt-1 block font-light">{b.lbl}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 md:px-10 bg-[#01315C]">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <span className="inline-block text-xs font-medium tracking-widest uppercase text-[#6AB2E4] mb-3">Kontakt</span>
            <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight tracking-tight mb-4">
              Zostaw zgłoszenie
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mt-12">
            <FadeIn>
              <p className="text-white/60 leading-relaxed text-[0.9375rem] font-light mb-8">
                Potrzebny rzetelny wykonawca do utrzymania terenów zielonych?
                Zostaw zgłoszenie — omówimy zadanie i zaproponujemy rozwiązanie.
              </p>
              {[
                { icon: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 10m-3 0a3 3 0 106 0 3 3 0 00-6 0', text: 'Łopuszańska 53A/18, Warszawa' },
                { icon: 'M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 013.19 4.18 2 2 0 015.15 2h3a2 2 0 012 1.72c.13.96.37 1.9.7 2.81a2 2 0 01-.45 2.11L9.09 9.91a16 16 0 006.99 7l1.27-1.27a2 2 0 012.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0122 17z', text: '+48 739 536 063' },
                { icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM2 12h20M12 2a15 15 0 010 20', text: 'zielo.com.pl' },
                { icon: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6', text: 'info@zielo.com.pl' },
              ].map(d => (
                <div key={d.text} className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-[#6AB2E4]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d={d.icon} />
                    </svg>
                  </div>
                  <span className="text-white/70 text-sm font-light">{d.text}</span>
                </div>
              ))}
            </FadeIn>
            <FadeIn delay={150}>
              <ContactForm />
            </FadeIn>
          </div>
        </div>
      </section>

      <footer className="bg-[#000d1a] py-8 px-6 text-center">
        <p className="text-white/30 text-sm font-light">
          © 2024 <span className="text-[#61B01F]">ZIELO</span> — zieleń bez trosk · Łopuszańska 53A/18, Warszawa · zielo.com.pl
        </p>
      </footer>
    </>
  )
}
