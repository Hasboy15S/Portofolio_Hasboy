import { useEffect, useRef, useState } from 'react'
import { motion as Motion, useTransform, useMotionValue } from 'framer-motion'
import Profil2 from '../../assets/Profil2.jpg'
import { MapPin, Cpu, Code2, Sparkles } from 'lucide-react'

const SKILL_GROUPS = [
  {
    label: 'Web & Backend',
    Icon: Code2,
    items: ['Next.js', 'React', 'JS / TS', 'Laravel', 'PHP', 'Python', 'FastAPI', 'Go (Gin)', 'Node.js', 'Phaser.js'],
  },
  {
    label: 'AI, Robotika & Infra',
    Icon: Cpu,
    items: ['OpenCV', 'YOLOv8', 'YuNet / SFace', 'ESP32 / Arduino', 'RoboDK', 'PostgreSQL', 'MongoDB', 'Docker', 'Coolify'],
  },
]

const HIGHLIGHTS = [
  { label: 'Angkatan 2027', sub: 'RPL · SMK Telkom PWT' },
  { label: 'LKS Jateng ’26', sub: 'Robotika Kolaboratif' },
  { label: 'End-to-End', sub: 'Web · AI · IoT' },
]

export default function About({ id = 'about', scrollProgress }) {
  const sectionRef = useRef()
  const fallbackProgress = useMotionValue(1)
  const progress = scrollProgress || fallbackProgress

  const [isMobile, setIsMobile] = useState(false)
  const textWrapperRef = useRef(null)
  const imageWrapperRef = useRef(null)
  const [textOffset, setTextOffset] = useState(200)
  const [imageOffset, setImageOffset] = useState(-400)

  useEffect(() => {
    const calculateOffsets = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)

      if (mobile) return

      const screenCenter = window.innerWidth / 2

      if (textWrapperRef.current) {
        const tRect = textWrapperRef.current.getBoundingClientRect()
        const tCenter = tRect.left + tRect.width / 2
        setTextOffset(screenCenter - tCenter)
      }

      if (imageWrapperRef.current) {
        const iRect = imageWrapperRef.current.getBoundingClientRect()
        const iCenter = iRect.left + iRect.width / 2
        setImageOffset(screenCenter - iCenter)
      }
    }

    calculateOffsets()
    const timer = setTimeout(calculateOffsets, 100)
    window.addEventListener('resize', calculateOffsets)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', calculateOffsets)
    }
  }, [])

  const textX = useTransform(progress, [0, 1], [isMobile ? 0 : textOffset, 0])
  const textY = useTransform(progress, [0, 1], [isMobile ? 100 : 0, 0])
  const textOpacity = useTransform(progress, [0, 0.4, 1], [0, 0, 1])

  const imageX = useTransform(progress, [0, 1], [isMobile ? 0 : imageOffset, 0])
  const imageY = useTransform(progress, [0, 1], [isMobile ? -150 : 0, 0])
  const imageRotate = useTransform(progress, [0, 1], [0, 2])
  const badgeOpacity = useTransform(progress, [0.4, 1], [0, 1])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && el.classList.add('hb-visible'),
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id={id}
      className="scroll-mt-20 bg-slate-50 dark:bg-[#0E1628] border-y border-slate-200 dark:border-white/10 relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ── Architectural Grid Background (Hero-matched) ── */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-60 dark:opacity-40"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(128, 128, 128, 0.12) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(128, 128, 128, 0.12) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* ── Ambient Blue Glow ── */}
      <div className="absolute bottom-0 left-0 right-0 h-[55%] bg-gradient-to-t from-blue-100/70 dark:from-blue-950/35 to-transparent pointer-events-none z-0" />
      <div
        aria-hidden
        className="absolute -top-28 right-10 w-80 h-80 rounded-full bg-blue-500/10 dark:bg-blue-600/15 blur-[110px] pointer-events-none z-0"
      />

      {/* ── Giant Background Watermark ── */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-0"
      >
        <span className="text-[12vw] font-black uppercase tracking-tighter text-slate-900/[0.03] dark:text-white/[0.025] whitespace-nowrap select-none">
          ENGINEER
        </span>
      </div>

      <div
        ref={sectionRef}
        className="hb-fade max-w-[1400px] w-full mx-auto px-6 lg:px-12 py-10 md:py-14 grid grid-cols-1 md:grid-cols-[1fr_340px] lg:grid-cols-[1fr_370px] gap-10 lg:gap-16 items-center relative z-10"
      >
        {/* ── Kiri: Narasi Editorial + Bento Skill ────────────────── */}
        <div ref={textWrapperRef}>
          <Motion.div style={{ x: textX, y: textY, opacity: textOpacity }}>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 backdrop-blur-sm mb-3">
              <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
              <span className="text-[11px] font-bold tracking-[2.5px] uppercase text-[#2563EB] dark:text-blue-400">
                01 // Tentang Saya
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 dark:text-white leading-[0.98] uppercase">
              Halo, Saya{' '}
              <span className="italic text-[#2563EB] dark:text-blue-400">Hasbi.</span>
            </h2>

            <p className="mt-4 text-sm sm:text-base lg:text-[17px] text-slate-700 dark:text-slate-300 leading-relaxed font-medium max-w-2xl">
              Siswa Rekayasa Perangkat Lunak (RPL / PPLG) di{' '}
              <span className="font-bold text-slate-900 dark:text-white">SMK Telkom Purwokerto</span>{' '}
              (Angkatan 2027) yang membangun aplikasi web scalable, pipeline computer vision, dan sistem robotika kolaboratif.
            </p>
            <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              Kompetitor LKS Robotika Kolaboratif Jawa Tengah &amp; pengembang infrastruktur{' '}
              <span className="font-semibold text-slate-800 dark:text-slate-200">StematelNextGen</span>{' '}
              — memadukan eksekusi rekayasa perangkat lunak secara menyeluruh dengan disiplin kepemimpinan kepramukaan dan basket kompetitif.
            </p>

            {/* Quick Stat Strip */}
            <div className="mt-5 grid grid-cols-3 gap-2.5 max-w-xl">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="px-3.5 py-2.5 rounded-xl bg-white/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 backdrop-blur-sm"
                >
                  <p className="text-xs sm:text-sm font-black text-slate-900 dark:text-white tracking-tight">
                    {item.label}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate">
                    {item.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Bento Skill Groups */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="p-3.5 rounded-2xl bg-white/85 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-2 mb-2.5">
                    <group.Icon className="w-4 h-4 text-[#2563EB] dark:text-blue-400" />
                    <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-slate-600 dark:text-slate-300">
                      {group.label}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-[#2563EB] dark:hover:border-blue-500 hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Motion.div>
        </div>

        {/* ── Kanan: Portrait Frame Editorial + Floating Badges ─── */}
        <div ref={imageWrapperRef} className="relative mx-auto md:mx-0 w-64 sm:w-72 lg:w-[360px]">
          <Motion.div className="w-full h-full relative" style={{ x: imageX, y: imageY }}>
            {/* Subtle blue aura behind photo */}
            <div
              aria-hidden
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-blue-600/20 via-cyan-500/10 to-transparent blur-2xl pointer-events-none"
            />

            <Motion.div
              className="relative rounded-3xl overflow-hidden bg-white dark:bg-[#0B1220] border border-slate-200 dark:border-white/15 shadow-2xl p-2"
              style={{ rotate: imageRotate }}
            >
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={Profil2}
                  alt="Muhammad Hasbi Takumi"
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-bold text-white/90">
                  <span className="uppercase tracking-widest">Hasbi Takumi</span>
                  <span className="px-2 py-0.5 rounded bg-blue-600/90 text-[10px]">RPL ’27</span>
                </div>
              </div>
            </Motion.div>

            {/* Floating status badge */}
            <Motion.div
              className="absolute -top-4 -right-3 sm:-right-5 z-20"
              style={{ opacity: badgeOpacity }}
            >
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white dark:bg-[#0B1220] text-slate-900 dark:text-white border border-slate-200 dark:border-white/15 shadow-xl text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-[#2563EB] dark:text-blue-400" />
                <span>Full-Stack &amp; Robotika</span>
              </div>
            </Motion.div>

            {/* Floating location chip */}
            <Motion.div
              className="absolute -bottom-5 -left-4 lg:-left-8 z-20"
              style={{ opacity: badgeOpacity }}
            >
              <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xl border border-slate-800 dark:border-white/20">
                <MapPin className="w-4 h-4 text-[#3B82F6]" />
                <span className="text-xs sm:text-sm font-bold tracking-wide">Purwokerto, ID</span>
              </div>
            </Motion.div>
          </Motion.div>
        </div>
      </div>
    </section>
  )
}
