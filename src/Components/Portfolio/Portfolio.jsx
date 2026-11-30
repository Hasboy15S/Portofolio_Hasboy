import { useState, useEffect, useRef } from 'react'
import { Server, ScanFace, Sprout, Gamepad2, Volume2, Globe, ArrowUpRight, ZoomIn } from 'lucide-react'
import ImageLightbox from '../ImageLightbox/ImageLightbox'
import hydroDashImg from '../../assets/MELON.png'

// ─── Proyek & Riset ─────
const PROJECTS = [
  {
    id: 1,
    code: '01 // INFRA PRODUKSI',
    title: 'StematelNextGen',
    subtitle: 'Platform LMS Siswa & Papan Peringkat',
    role: 'Pengembang Full-Stack & Infrastruktur · 2026',
    desc: 'Membangun & men-deploy platform LMS serta papan peringkat gamifikasi resmi SMK Telkom Purwokerto (stematelnextgen.smktelkom-pwt.sch.id) lengkap dengan rate limiting, proteksi SQLi, pemantauan uptime, dan uji beban k6 untuk JHIC 2026.',
    tags: ['Full-Stack', 'Cloud Infra', 'Uji Beban k6', 'Keamanan'],
    cats: ['web'],
    Icon: Server,
    accent: 'from-blue-600/30 via-cyan-500/15 to-transparent',
    link: 'https://stematelnextgen.smktelkom-pwt.sch.id',
    ctaLabel: 'Kunjungi situs',
    featured: true,
  },
  {
    id: 2,
    code: '02 // COMPUTER VISION',
    title: 'AbsensiYolo',
    subtitle: 'Presensi Pengenalan Wajah Real-Time',
    role: 'Pengembang AI & Backend · 2026',
    desc: 'Sistem presensi otomatis real-time berbasis computer vision menggunakan OpenCV, YuNet, dan SFace yang terintegrasi dengan dashboard FastAPI dan SQLite untuk verifikasi berlatensi rendah.',
    tags: ['OpenCV', 'YuNet / SFace', 'FastAPI', 'SQLite'],
    cats: ['ai'],
    Icon: ScanFace,
    accent: 'from-indigo-600/30 via-blue-500/15 to-transparent',
    link: 'https://github.com/Hasboy15S',
    ctaLabel: 'Lihat di GitHub',
    featured: true,
  },
  {
    id: 3,
    code: '03 // IOT & VISION',
    title: 'HydroVision AI',
    subtitle: 'Sistem Hidroponik Dutch Bucket Tenaga Surya Otomatis',
    role: 'Ketua Peneliti & Engineer IoT · 2026',
    desc: 'Lolos seleksi proposal nasional OPSI (Fisika Terapan & Rekayasa); sistem pemantauan hidroponik otomatis bertenaga surya dengan telemetri ESP32, Firebase RTDB, dan computer vision.',
    tags: ['ESP32', 'Firebase RTDB', 'Computer Vision', 'OPSI'],
    cats: ['iot', 'ai'],
    Icon: Sprout,
    accent: 'from-emerald-600/25 via-cyan-500/15 to-transparent',
    previewImg: hydroDashImg,
    link: 'https://github.com/Hasboy15S',
    ctaLabel: 'Lihat di GitHub',
  },
  {
    id: 4,
    code: '04 // GAME & API',
    title: 'Nusatopia',
    subtitle: 'Game Web Pertanian Budaya Indonesia',
    role: 'Pengembang Game Full-Stack · 2026',
    desc: 'Game simulasi pertanian 2D bertema budaya Indonesia yang dikembangkan dengan Phaser.js dan didukung REST API kustom menggunakan Laravel serta MongoDB.',
    tags: ['Phaser.js', 'Laravel', 'MongoDB', 'REST API'],
    cats: ['game', 'web'],
    Icon: Gamepad2,
    accent: 'from-amber-500/25 via-blue-500/15 to-transparent',
    link: 'https://github.com/Hasboy15S',
    ctaLabel: 'Lihat di GitHub',
  },
  {
    id: 5,
    code: '05 // AUDIO EMBEDDED',
    title: 'AURA Soundbox',
    subtitle: 'Kasir Pintar IoT & Soundbox Notifikasi Suara',
    role: 'Pengembang Embedded & Backend · 2026',
    desc: 'Perangkat hardware notifikasi suara pembayaran real-time yang mengintegrasikan ESP32, pembaca NFC PN532, penguat audio MAX98357A, dan komunikasi WebSockets.',
    tags: ['ESP32', 'PN532 NFC', 'MAX98357A', 'WebSockets'],
    cats: ['iot'],
    Icon: Volume2,
    accent: 'from-cyan-500/30 via-blue-600/15 to-transparent',
    link: 'https://github.com/Hasboy15S',
    ctaLabel: 'Lihat di GitHub',
  },
  {
    id: 6,
    code: '06 // WEB & SEO',
    title: 'hataku.my.id',
    subtitle: 'Portofolio Personal & Pusat Karya Web',
    role: 'Pengembang Web · 2026',
    desc: 'Website personal yang saya rancang, bangun, dan kelola sendiri dengan fokus pada performa, SEO, tema gelap/terang, serta pengalaman interaksi yang bersih.',
    tags: ['React', 'Tailwind CSS', 'Framer Motion', 'SEO'],
    cats: ['web'],
    Icon: Globe,
    accent: 'from-blue-600/30 via-sky-500/15 to-transparent',
    link: 'https://hataku.my.id',
    ctaLabel: 'Kunjungi situs',
  },
]

const FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'web', label: 'Web & Infra' },
  { key: 'ai', label: 'AI & Vision' },
  { key: 'iot', label: 'IoT & Robotika' },
  { key: 'game', label: 'Game' },
]

function ProjectCard(props) {
  const {
    code,
    title,
    subtitle,
    role,
    desc,
    tags,
    accent,
    previewImg,
    link,
    ctaLabel,
    featured,
    delay,
    className = '',
    onPreview,
  } = props
  const wrapRef = useRef()

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setTimeout(() => el.classList.add('hb-visible'), delay)
      },
      { threshold: 0.08 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <article ref={wrapRef} className={`hb-fade group ${className}`}>
      <div className="flex flex-col h-full rounded-[2rem] bg-white dark:bg-[#0E1628] border border-slate-200 dark:border-white/10 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_30px_60px_-30px_rgba(37,99,235,0.45)] dark:hover:shadow-[0_30px_60px_-30px_rgba(37,99,235,0.28)] hover:border-blue-400 dark:hover:border-blue-500/60">
        {/* Blueprint Cover / Screenshot */}
        <div
          className={`relative flex items-center justify-center overflow-hidden bg-[#0B1220] border-b border-slate-200 dark:border-white/10 ${
            featured ? 'h-52 sm:h-60 lg:h-64' : 'h-44 sm:h-48'
          }`}
        >
          {/* Grid inside cover */}
          <div
            className="absolute inset-0 pointer-events-none opacity-35"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(148, 163, 184, 0.15) 1px, transparent 1px),
                                linear-gradient(to bottom, rgba(148, 163, 184, 0.15) 1px, transparent 1px)`,
              backgroundSize: '36px 36px',
            }}
          />

          {/* Ambient gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${accent} pointer-events-none`} />

          {previewImg ? (
            <>
              <img
                src={previewImg}
                alt={`Pratinjau UI ${title}`}
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/90 via-[#0B1220]/20 to-transparent pointer-events-none" />
              <button
                type="button"
                onClick={onPreview}
                className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/80 hover:bg-[#2563EB] text-white text-[11px] font-bold border border-white/20 backdrop-blur transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                Pratinjau UI
              </button>
            </>
          ) : (
            <div className="relative z-10 flex flex-col items-center justify-center">
              <div className="p-5 rounded-3xl bg-white/[0.04] border border-white/10 backdrop-blur-sm shadow-2xl group-hover:scale-110 group-hover:border-blue-400/40 transition-all duration-500">
                <props.Icon
                  className={`text-blue-400 ${featured ? 'w-14 h-14' : 'w-11 h-11'}`}
                  strokeWidth={1.5}
                />
              </div>
            </div>
          )}

          {/* Top-left code pill & Featured pill */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10 pointer-events-none">
            <span className="px-3 py-1 rounded-md bg-slate-950/80 border border-white/10 text-[10px] font-bold tracking-widest text-slate-300 backdrop-blur">
              {code}
            </span>
            {featured && (
              <span className="px-3 py-1 rounded-md bg-[#2563EB] text-white text-[10px] font-black tracking-widest shadow-lg">
                UNGGULAN
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="p-6 sm:p-7 flex flex-col flex-1 no-underline"
        >
          <div className="flex flex-wrap gap-1.5 mb-3.5">
            {tags.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-900/25 text-[#2563EB] dark:text-blue-400 text-[11px] font-bold tracking-wide border border-blue-100/80 dark:border-blue-500/20"
              >
                {t}
              </span>
            ))}
          </div>

          <h3
            className={`font-black tracking-tight text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors ${
              featured ? 'text-2xl sm:text-3xl' : 'text-xl'
            }`}
          >
            {title}
          </h3>
          {subtitle && (
            <p className="mt-1 text-sm font-bold text-[#2563EB] dark:text-blue-400">{subtitle}</p>
          )}
          {role && (
            <p className="mt-0.5 text-xs font-semibold text-slate-500 dark:text-slate-400">{role}</p>
          )}

          <p className="mt-3 text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed font-medium flex-1">
            {desc}
          </p>

          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] dark:text-blue-400">
            {ctaLabel}
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </a>
      </div>
    </article>
  )
}

export default function Portfolio() {
  const [active, setActive] = useState('all')
  const [previewItems, setPreviewItems] = useState([])
  const [previewIndex, setPreviewIndex] = useState(null)
  const headRef = useRef()

  useEffect(() => {
    const el = headRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && el.classList.add('hb-visible'),
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const filtered = active === 'all' ? PROJECTS : PROJECTS.filter((p) => p.cats.includes(active))

  const handleOpenPreview = (project) => {
    if (!project.previewImg) return
    setPreviewItems([
      {
        src: project.previewImg,
        title: `${project.title} — ${project.subtitle}`,
        subtitle: project.role,
        category: project.code,
        year: '2026',
        detail: project.desc,
        badgeText: 'Tangkapan Layar Dashboard',
        kind: 'activity',
        isPlaceholder: false,
      },
    ])
    setPreviewIndex(0)
  }

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 relative py-14 md:py-24 overflow-hidden bg-white dark:bg-[#0B1220]"
    >
      {/* ── Grid Background (Hero-matched) ── */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-50 dark:opacity-30"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(128, 128, 128, 0.12) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(128, 128, 128, 0.12) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Ambient watermark */}
      <div
        aria-hidden
        className="absolute top-12 right-0 pointer-events-none overflow-hidden z-0 select-none opacity-[0.03] dark:opacity-[0.025]"
      >
        <span className="text-[11vw] font-black uppercase italic tracking-tighter leading-none text-slate-900 dark:text-white">
          PROYEK
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div ref={headRef} className="hb-fade mb-12">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            <span className="text-[11px] font-bold tracking-[2.5px] uppercase text-[#2563EB] dark:text-blue-400">
              04 // Karya &amp; Riset
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 dark:text-white uppercase leading-[0.98]">
                Proyek <span className="italic text-[#2563EB] dark:text-blue-400">Pilihan.</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg font-medium text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                Proyek rekayasa perangkat lunak, AI &amp; computer vision, IoT, dan game yang saya rancang, deploy, dan kembangkan.
              </p>
            </div>

            {/* Filter pills */}
            <div className="flex flex-wrap gap-2">
              {FILTERS.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActive(key)}
                  className={`
                    px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all duration-300 active:scale-95
                    ${
                      active === key
                        ? 'bg-[#2563EB] border-[#2563EB] text-white shadow-md shadow-blue-500/25'
                        : 'bg-white/80 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-[#2563EB] dark:hover:border-blue-500 hover:text-[#2563EB] dark:hover:text-blue-400'
                    }
                  `}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid proyek: 2 card featured (2 cols each) + 4 card (1 col each) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
          {filtered.map((p, i) => (
            <ProjectCard
              key={p.id}
              {...p}
              delay={Math.min(i * 65, 240)}
              className={p.featured && active === 'all' ? 'md:col-span-2 lg:col-span-2' : ''}
              onPreview={() => handleOpenPreview(p)}
            />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="mt-16 text-center">
          <a
            href="https://github.com/Hasboy15S"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-slate-200 dark:border-white/10 text-[15px] font-bold text-slate-800 dark:text-white hover:border-[#2563EB] dark:hover:border-blue-500 hover:bg-[#2563EB] hover:text-white transition-all duration-300 no-underline shadow-lg hover:shadow-blue-500/30 active:scale-95 group"
          >
            Lihat semua proyek di GitHub
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>

      <ImageLightbox
        items={previewItems}
        index={previewIndex}
        onClose={() => setPreviewIndex(null)}
        onChangeIndex={setPreviewIndex}
      />
    </section>
  )
}
