import { useEffect, useRef, useState } from 'react'
import { Mail, Phone, MapPin, ArrowUpRight, Copy, Check } from 'lucide-react'

const CONTACT_INFO = [
  { Icon: Mail, label: 'Email', value: 'mhasbi.takumi@gmail.com', href: 'mailto:mhasbi.takumi@gmail.com', copyable: true },
  { Icon: Phone, label: 'Telepon', value: '+62 896-1830-5931', href: 'tel:+6289618305931' },
  { Icon: MapPin, label: 'Lokasi', value: 'Purwokerto, Jawa Tengah, Indonesia' },
]

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-hasbi-takumi' },
  { label: 'GitHub', href: 'https://github.com/Hasboy15S' },
  { label: 'Instagram', href: 'https://www.instagram.com/hasbiboys8' },
]

export default function Contact() {
  const sectionRef = useRef()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && el.classList.add('hb-visible'),
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleCopyEmail = (e, value) => {
    e.preventDefault()
    e.stopPropagation()
    navigator.clipboard?.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const cardCls =
    'group flex items-center justify-between gap-4 p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-blue-400/40 transition-all duration-300 no-underline'

  return (
    <section id="contact" className="scroll-mt-20 px-6 sm:px-10 lg:px-12 py-12 md:pb-24">
      <div
        ref={sectionRef}
        className="hb-fade relative max-w-[1400px] mx-auto rounded-[2rem] bg-slate-900 dark:bg-[#0E1628] text-white overflow-hidden px-6 py-12 sm:px-14 sm:py-20 border border-slate-800 dark:border-white/10 shadow-2xl"
      >
        {/* Architectural grid matching Hero */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(148, 163, 184, 0.15) 1px, transparent 1px),
                              linear-gradient(to bottom, rgba(148, 163, 184, 0.15) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Ambient blue glow */}
        <div
          aria-hidden
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-600/25 blur-[120px] pointer-events-none"
        />
        <div
          aria-hidden
          className="absolute -bottom-28 -left-28 w-80 h-80 rounded-full bg-cyan-500/10 blur-[110px] pointer-events-none"
        />

        {/* Watermark teks outline */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-end justify-end opacity-[0.04] select-none pr-6"
        >
          <span
            className="font-black tracking-tighter leading-none text-[7rem] sm:text-[13rem] uppercase italic"
            style={{ WebkitTextStroke: '2px #FFFFFF', color: 'transparent' }}
          >
            KONTAK
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-16 items-start">
          {/* ── Kiri: headline ajakan + tombol email ──────────── */}
          <div>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-bold tracking-[2.5px] uppercase text-blue-400">
                05 // Hubungi Saya
              </span>
            </div>

            <h2 className="font-black text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-[0.98] uppercase">
              Mari <br />
              <span className="italic text-blue-400">Berkolaborasi.</span>
            </h2>
            <p className="mt-6 text-slate-300 leading-relaxed max-w-lg text-base sm:text-lg font-medium">
              Terbuka untuk proyek pengembangan web, riset AI/IoT, kolaborasi lomba teknologi, maupun kesempatan magang dan freelance.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="mailto:mhasbi.takumi@gmail.com"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[15px] font-bold transition-all duration-300 no-underline shadow-xl shadow-blue-600/30 active:scale-95 group"
              >
                <Mail className="w-5 h-5" />
                Kirim Pesan
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={(e) => handleCopyEmail(e, 'mhasbi.takumi@gmail.com')}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-sm font-bold text-slate-200 transition-all active:scale-95"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    Email Tersalin!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-blue-400" />
                    Salin Email
                  </>
                )}
              </button>
            </div>
          </div>

          {/* ── Kanan: info kontak + sosial ───────────────────── */}
          <div className="flex flex-col gap-4">
            {CONTACT_INFO.map((item) => {
              const content = (
                <>
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0 border border-blue-500/20 group-hover:bg-[#2563EB] group-hover:border-[#2563EB] transition-colors">
                      <item.Icon className="w-5 h-5 text-blue-400 group-hover:text-white transition-colors" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                        {item.label}
                      </p>
                      <p className="text-sm sm:text-base font-semibold truncate mt-0.5 text-slate-100">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  {item.href && (
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-400 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                </>
              )
              return item.href ? (
                <a key={item.label} href={item.href} className={cardCls}>
                  {content}
                </a>
              ) : (
                <div key={item.label} className={cardCls}>
                  {content}
                </div>
              )
            })}

            <div className="mt-2 grid grid-cols-3 gap-3">
              {SOCIALS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-bold text-slate-200 hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white transition-all duration-300 no-underline"
                >
                  {label}
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
