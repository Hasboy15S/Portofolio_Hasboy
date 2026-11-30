import { useEffect, useRef, useState } from 'react'
import { GraduationCap, Award, ExternalLink, BadgeCheck, ZoomIn, ShieldCheck, Sparkles } from 'lucide-react'
import ImageLightbox from '../ImageLightbox/ImageLightbox'
import azureCertImg from '../../assets/Ai.png'
import dicodingCertImg from '../../assets/certificates/dicoding-sql.jpg'
import lksCertImg from '../../assets/certificates/lks-2026.jpg'
import jhicCertImg from '../../assets/certificates/jhic-2026.jpg'
import unikaCertImg from '../../assets/certificates/unika-webdev-2026.jpg'
import certPlaceholderImg from '../../assets/placeholders/cert-placeholder.jpg'

const EDUCATIONS = [
  {
    id: 1,
    index: '01',
    level: 'Sekolah Menengah Kejuruan',
    school: 'SMK Telkom Purwokerto',
    major: 'Rekayasa Perangkat Lunak (RPL / PPLG)',
    year: 'Lulus 2027',
    highlight: 'Angkatan 2027',
    desc: 'Berfokus pada pengembangan web full-stack, computer vision, telemetri IoT, dan robotika kolaboratif. Pengembang platform StematelNextGen sekaligus perwakilan LKS Robotika Provinsi Jawa Tengah.',
  },
  {
    id: 2,
    index: '02',
    level: 'Sekolah Menengah Pertama',
    school: 'SMP N 4 Purwokerto',
    major: 'Umum',
    year: '2020 – 2023',
    highlight: 'Lulus',
    desc: 'Menyelesaikan pendidikan menengah pertama dengan capaian akademik yang baik serta aktif dalam organisasi dan ekstrakurikuler termasuk Pramuka.',
  },
]

const CERTIFICATIONS = [
  {
    id: 1,
    category: 'Cloud & AI',
    title: 'Microsoft Certified: Azure AI Fundamentals (AI-900)',
    issuer: 'Microsoft · KOMDIGI · elevAIte',
    year: 'Jul 2025',
    detail: 'Nomor Sertifikat: 66e6cbb9 · Beban kerja AI & Azure Cognitive Services',
    src: azureCertImg,
    isPlaceholder: false,
    badgeText: 'Sertifikat Resmi',
  },
  {
    id: 2,
    category: 'Basis Data · DBS Coding Camp 3.0',
    title: 'Belajar Dasar Structured Query Language (SQL)',
    issuer: 'Dicoding Indonesia',
    year: 'Sep 2026',
    detail: 'ID: QLZ9NQE19ZSD · Berlaku hingga 15 September 2029',
    link: 'https://www.dicoding.com/certificates/QLZ9NQE19ZSD',
    src: dicodingCertImg,
    isPlaceholder: false,
    badgeText: 'Sertifikat Resmi',
  },
  {
    id: 3,
    category: 'Sertifikat Lomba',
    title: 'LKS XXXIV Prov. Jawa Tengah — Collaborative Robot System Integration',
    issuer: 'Dinas Pendidikan Prov. Jawa Tengah',
    year: 'Apr 2026',
    detail: 'Nomor: 400.3.6.3/22826.203/2026 · Kabupaten Banyumas',
    src: lksCertImg,
    isPlaceholder: false,
    badgeText: 'Sertifikat Resmi',
  },
  {
    id: 4,
    category: 'Sertifikat Lomba',
    title: 'JHIC 2026 — Quarter Finalist (Web Development)',
    issuer: 'PT Jagoan Hosting Indonesia · Garuda Spark',
    year: 'Sep 2026',
    detail: 'Jagoan Hosting Innovation Competition 2026 · Cabang Web Development',
    src: jhicCertImg,
    isPlaceholder: false,
    badgeText: 'Sertifikat Resmi',
  },
  {
    id: 5,
    category: 'Sertifikat Lomba',
    title: 'Lomba Web Development (Mahasiswa/SMA-SMK)',
    issuer: 'BEM FIK Unika Soegijapranata Semarang',
    year: 'Feb – Apr 2026',
    detail: 'Peserta Lomba Web Development · 1 Februari – 8 April 2026',
    src: unikaCertImg,
    isPlaceholder: false,
    badgeText: 'Sertifikat Resmi',
  },
  {
    id: 6,
    category: 'Pengembangan Web',
    title: 'TELKOM DigiUp — Pengembangan Web dengan Laravel',
    issuer: 'Telkom Indonesia',
    year: '2025',
    detail: 'Pratinjau sementara · Scan sertifikat resmi TELKOM DigiUp menyusul',
    src: certPlaceholderImg,
    shortBadge: 'DIGIUP · LARAVEL',
    isPlaceholder: true,
    badgeText: 'Pratinjau Sementara',
  },
  {
    id: 7,
    category: 'Kecerdasan Buatan',
    title: 'AI Ignition — Dasar Kecerdasan Buatan',
    issuer: 'IBM SkillsBuild',
    year: '2026',
    detail: 'Pratinjau sementara · Scan sertifikat resmi IBM SkillsBuild menyusul',
    src: certPlaceholderImg,
    shortBadge: 'IBM · AI IGNITION',
    isPlaceholder: true,
    badgeText: 'Pratinjau Sementara',
  },
  {
    id: 8,
    category: 'Kemampuan Bahasa Inggris',
    title: 'Skor Resmi TOEIC: 570',
    issuer: 'ETS / TOEIC',
    year: '2026',
    detail: 'Pratinjau sementara · Foto lembar skor resmi TOEIC 570 menyusul',
    src: certPlaceholderImg,
    shortBadge: 'TOEIC · 570',
    isPlaceholder: true,
    badgeText: 'Pratinjau Sementara',
  },
]

function EduCard({ index, level, school, major, year, highlight, desc, delay }) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setTimeout(() => el.classList.add('hb-visible'), delay)
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div ref={ref} className="hb-fade group relative pl-8 sm:pl-12">
      <div className="absolute left-[-5px] top-6 w-4 h-4 rounded-full bg-white dark:bg-[#0B1220] border-[4px] border-[#2563EB] z-10 transition-transform duration-300 group-hover:scale-125" />

      <div className="p-6 rounded-2xl bg-white/90 dark:bg-white/[0.04] backdrop-blur-sm border border-slate-200 dark:border-white/10 hover:shadow-xl hover:shadow-blue-500/10 hover:border-[#2563EB]/60 dark:hover:border-blue-500/40 hover:-translate-y-1 transition-all duration-300">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-black text-slate-400">{index}</span>
              <span className="text-slate-300 dark:text-white/20">/</span>
              <p className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#2563EB] dark:text-blue-400">
                {level}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="p-2.5 bg-blue-50 dark:bg-blue-500/10 text-[#2563EB] dark:text-blue-400 rounded-xl border border-blue-100 dark:border-blue-500/20">
                <GraduationCap className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors duration-300">
                  {school}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{major}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            <span className="text-[11px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-500/10 px-3 py-1.5 rounded-md border border-blue-100 dark:border-blue-500/20">
              {year}
            </span>
            <span
              className={`text-[11px] font-bold px-3 py-1.5 rounded-md ${
                highlight !== 'Lulus'
                  ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20'
                  : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-white/10'
              }`}
            >
              {highlight}
            </span>
          </div>
        </div>
        <p className="mt-4 text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
          {desc}
        </p>
      </div>
    </div>
  )
}

function CertCard({
  category,
  title,
  issuer,
  year,
  detail,
  link,
  src,
  shortBadge,
  isPlaceholder,
  delay,
  onOpen,
}) {
  const ref = useRef()
  useEffect(() => {
    const el = ref.current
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
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen()
        }
      }}
      aria-label={`Buka sertifikat ${title}`}
      className="hb-fade group cursor-pointer rounded-2xl bg-white dark:bg-[#0E1628] border border-slate-200 dark:border-white/10 hover:border-[#2563EB] dark:hover:border-blue-500/60 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 overflow-hidden flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
    >
      {/* Thumbnail Image Preview */}
      <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden border-b border-slate-200 dark:border-white/10">
        <img
          src={src}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

        {/* Status Pill */}
        <span
          className={`absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border ${
            isPlaceholder
              ? 'bg-amber-500/20 text-amber-200 border-amber-400/30'
              : 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30'
          }`}
        >
          {isPlaceholder ? <Sparkles className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
          {isPlaceholder ? 'Pratinjau' : 'Terverifikasi'}
        </span>

        {/* Year badge */}
        <span className="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-md bg-slate-950/75 text-slate-200 border border-white/15 backdrop-blur">
          {year}
        </span>

        {/* Center label for placeholder certs */}
        {shortBadge && (
          <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-slate-950/80 border border-blue-400/30 text-[10px] font-black tracking-widest text-blue-300 uppercase">
            {shortBadge}
          </span>
        )}

        {/* Hover zoom pill */}
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2563EB] text-white text-[10px] font-bold opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-lg">
          <ZoomIn className="w-3 h-3" />
          Lihat
        </span>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[1.2px] text-[#2563EB] dark:text-blue-400 mb-1.5">
            {category}
          </p>
          <h4 className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white leading-snug group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
            {title}
          </h4>
          <p className="mt-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <BadgeCheck className="w-3.5 h-3.5 text-[#2563EB] dark:text-blue-400 shrink-0" />
            <span className="truncate">{issuer}</span>
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <span className="truncate">{detail}</span>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              title="Verifikasi resmi"
              className="inline-flex items-center gap-1 font-bold text-[#2563EB] dark:text-blue-400 hover:underline shrink-0"
            >
              Verifikasi
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Education() {
  const [selectedCertIndex, setSelectedCertIndex] = useState(null)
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

  const lightboxItems = CERTIFICATIONS.map((c) => ({
    src: c.src,
    title: c.title,
    subtitle: c.issuer,
    category: c.category,
    year: c.year,
    detail: c.detail,
    link: c.link,
    linkLabel: 'Verifikasi di Dicoding',
    badgeText: c.badgeText,
    kind: 'cert',
    isPlaceholder: c.isPlaceholder,
  }))

  return (
    <section
      id="education"
      className="scroll-mt-20 relative py-14 md:py-24 overflow-hidden bg-slate-50 dark:bg-[#0E1628] border-y border-slate-200 dark:border-white/10"
    >
      {/* Architectural Grid Background */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-50 dark:opacity-35"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(128, 128, 128, 0.12) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(128, 128, 128, 0.12) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Ambient Glow & Watermark */}
      <div
        aria-hidden
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-72 rounded-full bg-blue-600/10 blur-[130px] pointer-events-none z-0"
      />
      <div
        aria-hidden
        className="absolute top-12 right-0 pointer-events-none overflow-hidden z-0 select-none opacity-[0.03] dark:opacity-[0.025]"
      >
        <span className="text-[10vw] font-black uppercase italic tracking-tighter leading-none text-slate-900 dark:text-white">
          SERTIFIKAT
        </span>
      </div>

      <div className="relative z-10 px-6 sm:px-10 lg:px-12 max-w-[1400px] w-full mx-auto">
        {/* Header */}
        <div ref={headRef} className="hb-fade mb-12">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            <span className="text-[11px] font-bold tracking-[2.5px] uppercase text-[#2563EB] dark:text-blue-400">
              03 // Akademik &amp; Sertifikasi
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 dark:text-white uppercase leading-[0.98]">
            Pendidikan &amp;{' '}
            <span className="italic text-[#2563EB] dark:text-blue-400">Sertifikat.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg font-medium text-slate-600 dark:text-slate-400 max-w-2xl">
            Riwayat pendidikan formal serta sertifikat resmi — klik kartu sertifikat untuk memperbesar &amp; menelusuri galeri.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative max-w-4xl">
          <div className="absolute left-[1.5px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#2563EB] via-slate-300 dark:via-white/15 to-transparent" />
          <div className="flex flex-col gap-6">
            {EDUCATIONS.map((edu, i) => (
              <EduCard key={edu.id} {...edu} delay={i * 80} />
            ))}
          </div>
        </div>

        {/* Certifications & Licenses Grid */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-[#2563EB] dark:text-blue-400 border border-blue-100 dark:border-blue-500/20">
                <Award className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase">
                  Lisensi &amp; Sertifikat Resmi
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                  5 sertifikat resmi terscan · 3 kredensial tambahan dengan pratinjau sementara
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CERTIFICATIONS.map((cert, i) => (
              <CertCard
                key={cert.id}
                {...cert}
                delay={Math.min(i * 55, 220)}
                onOpen={() => setSelectedCertIndex(i)}
              />
            ))}
          </div>
        </div>
      </div>

      <ImageLightbox
        items={lightboxItems}
        index={selectedCertIndex}
        onClose={() => setSelectedCertIndex(null)}
        onChangeIndex={setSelectedCertIndex}
      />
    </section>
  )
}
