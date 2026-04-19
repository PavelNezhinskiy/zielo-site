export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Logo + tagline */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="font-display text-white text-lg leading-none">Z</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-accent rounded-full border-2 border-secondary" />
            </div>
            <div>
              <div className="font-display text-white text-lg">ZIELO</div>
              <div className="text-white/30 text-xs">Zieleń bez trosk</div>
            </div>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-6 text-white/40 text-sm">
            {[
              ['#o-firmie', 'O firmie'],
              ['#uslugi', 'Usługi'],
              ['#dlaczego-zielo', 'Dlaczego ZIELO'],
              ['#proces', 'Proces'],
              ['#kontakt', 'Kontakt'],
            ].map(([href, label]) => (
              <a key={href} href={href} className="hover:text-white transition-colors">
                {label}
              </a>
            ))}
          </nav>

          {/* Contact shorthand */}
          <div className="text-white/30 text-xs text-right">
            <div>
              <a href="tel:+48739536063" className="hover:text-white/60 transition-colors">+48 739 536 063</a>
            </div>
            <div>
              <a href="mailto:info@zielo.com.pl" className="hover:text-white/60 transition-colors">info@zielo.com.pl</a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-white/20 text-xs">
          <p>© {new Date().getFullYear()} ZIELO. Wszelkie prawa zastrzeżone.</p>
          <p>Łopuszańska 53A/18, Warszawa</p>
        </div>
      </div>
    </footer>
  )
}
