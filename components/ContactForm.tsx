'use client'
import { useState } from 'react'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Replace with actual form submission (e.g. Formspree, Resend, etc.)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-[#61B01F]/20 flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-[#61B01F]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl text-white mb-2">Zgłoszenie wysłane!</h3>
        <p className="text-white/60 text-sm">Odezwiemy się najszybciej jak to możliwe.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-xs text-white/50 mb-2 tracking-wide">Imię i nazwisko</label>
        <input
          type="text"
          required
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          placeholder="Jan Kowalski"
          className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white
                     placeholder:text-white/25 text-[0.9375rem] outline-none font-light
                     focus:border-[#61B01F]/50 transition-colors duration-200"
        />
      </div>
      <div>
        <label className="block text-xs text-white/50 mb-2 tracking-wide">Telefon</label>
        <input
          type="tel"
          required
          value={form.phone}
          onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
          placeholder="+48 000 000 000"
          className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white
                     placeholder:text-white/25 text-[0.9375rem] outline-none font-light
                     focus:border-[#61B01F]/50 transition-colors duration-200"
        />
      </div>
      <div>
        <label className="block text-xs text-white/50 mb-2 tracking-wide">Wiadomość</label>
        <textarea
          required
          value={form.message}
          onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
          placeholder="Opisz swoje potrzeby..."
          rows={5}
          className="w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-white
                     placeholder:text-white/25 text-[0.9375rem] outline-none font-light resize-y
                     focus:border-[#61B01F]/50 transition-colors duration-200"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-[#61B01F] text-white py-3.5 rounded-full font-medium text-[0.9375rem]
                   hover:bg-[#4f960f] transition-all duration-200 hover:-translate-y-0.5"
      >
        Wyślij zgłoszenie
      </button>
    </form>
  )
}
