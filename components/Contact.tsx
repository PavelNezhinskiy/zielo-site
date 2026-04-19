'use client'

import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate submission
    await new Promise((r) => setTimeout(r, 900))
    setLoading(false)
    setSent(true)
  }

  return (
    <section id="kontakt" className="py-24 lg:py-32" style={{ background: '#01315C' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: info */}
          <div>
            <div className="reveal flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-primary" />
              <span className="text-primary text-xs font-medium uppercase tracking-widest">Kontakt</span>
            </div>

            <h2 className="reveal font-display text-white mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15 }}>
              Potrzebny rzetelny
              <br />wykonawca?
            </h2>
            <p className="reveal text-white/55 mb-10 leading-relaxed">
              Zostaw zgłoszenie — omówimy zadanie i zaproponujemy rozwiązanie.
            </p>

            {/* Contact details */}
            <div className="reveal space-y-5">
              {[
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.5"/>
                      <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  ),
                  label: 'Adres',
                  value: 'Łopuszańska 53A/18, Warszawa',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.72A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l.56-.56a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  ),
                  label: 'Telefon',
                  value: '+48 739 536 063',
                  href: 'tel:+48739536063',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  ),
                  label: 'E-mail',
                  value: 'info@zielo.com.pl',
                  href: 'mailto:info@zielo.com.pl',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  ),
                  label: 'WWW',
                  value: 'zielo.com.pl',
                  href: 'https://zielo.com.pl',
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 text-white/70 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-white/40 text-xs uppercase tracking-widest mb-0.5">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="text-white hover:text-primary transition-colors font-medium">
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-white font-medium">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="reveal">
            <div className="bg-white rounded-2xl p-8">
              {sent ? (
                <div className="flex flex-col items-center justify-center h-full py-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-primary">
                      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="font-display text-secondary text-2xl mb-2">Dziękujemy!</h3>
                  <p className="text-secondary/55">Skontaktujemy się z Tobą wkrótce.</p>
                </div>
              ) : (
                <>
                  <h3 className="font-display text-secondary text-xl mb-6">Zostaw zgłoszenie</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-secondary/60 uppercase tracking-widest mb-2">
                        Imię i nazwisko
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jan Kowalski"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-secondary placeholder:text-secondary/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium text-secondary/60 uppercase tracking-widest mb-2">
                        Telefon
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+48 000 000 000"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-secondary placeholder:text-secondary/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-xs font-medium text-secondary/60 uppercase tracking-widest mb-2">
                        Wiadomość
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Opisz czego potrzebujesz..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-secondary placeholder:text-secondary/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full btn-primary py-3.5 rounded-xl font-medium disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Wysyłanie...' : 'Wyślij zgłoszenie'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
