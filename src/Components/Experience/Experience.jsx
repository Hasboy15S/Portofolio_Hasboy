import { useEffect, useRef, useState } from 'react'
import { Bot, Trophy, FlaskConical, Globe, Shield, Users, Dribbble, Eye, Camera, ShieldCheck } from 'lucide-react'
import ImageLightbox from '../ImageLightbox/ImageLightbox'
import orgImage from '../../assets/ORGANIZATION.png'
import dewanActivityImg from '../../assets/activities/dewan-ambalan-activity.jpg'
import tunasMudaImg from '../../assets/activities/tunas-muda-2025.jpg'
import jhicActivityImg from '../../assets/activities/jhic-activity-2026.jpg'
import opsiActivityImg from '../../assets/activities/opsi-2026.jpg'
import melonDashImg from '../../assets/MELON.png'
import lksCertImg from '../../assets/certificates/lks-2026.jpg'
import jhicCertImg from '../../assets/certificates/jhic-2026.jpg'
import unikaCertImg from '../../assets/certificates/unika-webdev-2026.jpg'
import basketballImg from '../../assets/activities/dandim-cup-2026.jpg'

const EXPERIENCES = [
  {
    id: 1,
    cat: 'competition',
    tag: 'Kompetisi · Robotika',
    title: 'Finalis Provinsi — LKS Robotika Kolaboratif',
    org: 'LKS XXXIV Pendidikan Menengah Provinsi Jawa Tengah',
    description:
      'Mewakili SMK Telkom Purwokerto & Kabupaten Banyumas pada bidang lomba Collaborative Robot System Integration (13–16 April 2026). Memprogram dan mengintegrasikan alur kerja lengan robot kolaboratif untuk otomasi industri.',
    year: '2026',
    Icon: Bot,
    previewSrc: lksCertImg,
    previewLabel: 'Sertifikat LKS',
    media: [
      {
        src: lksCertImg,
        title: 'LKS XXXIV Provinsi Jawa Tengah — Collaborative Robot System Integration',
        subtitle: 'Dinas Pendidikan Provinsi Jawa Tengah · SMK Telkom Purwokerto',
        category: 'Kompetisi · Robotika',
        year: '13–16 April 2026',
        detail: 'Sertifikat Resmi No. 400.3.6.3/22826.203/2026 — Kabupaten Banyumas',
        badgeText: 'Sertifikat Resmi',
        kind: 'cert',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 2,
    cat: 'competition',
    tag: 'Kompetisi · Web & Infra',
    title: 'Quarter Finalist — JHIC 2026 & Kompetitor Web Dev',
    org: 'Jagoan Hosting (JHIC), FICPACT Cup & Unika Soegijapranata',
    description:
      'Quarter Finalist pada Jagoan Hosting Innovation Competition (JHIC) 2026 cabang Web Development (Sep 2026), serta peserta FICPACT Cup dan Lomba Web Dev Unika Soegijapranata (Feb–Apr 2026). Men-deploy infrastruktur cloud produksi dan membangun solusi web full-stack dalam waktu terbatas.',
    year: '2026',
    Icon: Globe,
    previewSrc: jhicActivityImg,
    previewLabel: 'Foto & 2 Sertif',
    media: [
      {
        src: jhicActivityImg,
        title: 'Jagoan Hosting Innovation Competition (JHIC) 2026 — Dokumentasi Tim',
        subtitle: 'Tim PPLG SMK Telkom Purwokerto · Garuda Spark & KOMDIGI',
        category: 'Kompetisi · Web & Infra',
        year: '2026',
        detail: 'Dokumentasi tim saat mengikuti rangkaian Jagoan Hosting Innovation Competition (JHIC) 2026 (1/3)',
        badgeText: 'Dokumentasi Kegiatan',
        kind: 'activity',
        isPlaceholder: false,
      },
      {
        src: jhicCertImg,
        title: 'Jagoan Hosting Innovation Competition (JHIC) 2026 — Quarter Finalist',
        subtitle: 'PT Jagoan Hosting Indonesia · Cabang Web Development',
        category: 'Kompetisi · Web & Infra',
        year: '11 September 2026',
        detail: 'Sertifikat Penghargaan Quarter Finalist JHIC 2026 (2/3)',
        badgeText: 'Sertifikat Resmi',
        kind: 'cert',
        isPlaceholder: false,
      },
      {
        src: unikaCertImg,
        title: 'Lomba Web Development — Universitas Katolik Soegijapranata',
        subtitle: 'BEM Fakultas Ilmu Komputer Unika Soegijapranata Semarang',
        category: 'Kompetisi · Web Dev',
        year: '1 Feb – 8 Apr 2026',
        detail: 'Sertifikat Peserta Lomba Web Development (3/3)',
        badgeText: 'Sertifikat Resmi',
        kind: 'cert',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 3,
    cat: 'competition',
    tag: 'Riset · Nasional',
    title: 'Lolos Seleksi Proposal Nasional — OPSI',
    org: 'Bidang Fisika Terapan & Rekayasa',
    description:
      'Lolos seleksi proposal penelitian nasional OPSI melalui HydroVision AI, merancang sistem pemantauan hidroponik otomatis bertenaga surya dengan telemetri ESP32 dan computer vision.',
    year: '2026',
    Icon: FlaskConical,
    previewSrc: opsiActivityImg,
    previewLabel: 'Poster & Sistem',
    media: [
      {
        src: opsiActivityImg,
        title: 'OPSI 2026 Puspresnas — Lolos Review Proposal & Tahap Penelitian',
        subtitle: 'SMK Telkom Purwokerto · Bidang Fisika Terapan & Rekayasa',
        category: 'Riset · Nasional',
        year: '2026',
        detail: 'Pengumuman resmi 3 tim SMK Telkom Purwokerto yang lolos review proposal dan lanjut ke tahap penelitian OPSI 2026 (1/2).',
        badgeText: 'Poster Pengumuman',
        kind: 'activity',
        isPlaceholder: false,
      },
      {
        src: melonDashImg,
        title: 'HydroVision AI — Dashboard Hidroponik Pintar & Telemetri YOLO',
        subtitle: 'OPSI Fisika Terapan & Rekayasa · Ketua Peneliti & Engineer IoT',
        category: 'Riset · Nasional',
        year: '2026',
        detail: 'Tampilan sistem pemantauan pH, EC nutrisi, deteksi kamera YOLO, dan kontrol pompa berbasis ESP32 (2/2).',
        badgeText: 'Dokumentasi Sistem',
        kind: 'activity',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 4,
    cat: 'leadership',
    tag: 'Kepemimpinan · Protokol',
    title: 'Pasukan Tunas Muda (Petugas Protokol Upacara)',
    org: 'Kwartir Cabang Banyumas',
    description:
      'Terpilih sebagai petugas protokol tingkat kabupaten pada peringatan Hari Pramuka Banyumas, menjalankan koordinasi upacara formal serta kedisiplinan lintas satuan.',
    year: '2025',
    Icon: Shield,
    previewSrc: tunasMudaImg,
    previewLabel: 'Foto Protokol',
    media: [
      {
        src: tunasMudaImg,
        title: 'Pasukan Tunas Muda — Kwartir Cabang Banyumas',
        subtitle: 'Petugas Protokol Upacara · Pendopo Sipanji Banyumas',
        category: 'Kepemimpinan · Protokol',
        year: '2025',
        detail: 'Dokumentasi resmi Pasukan Tunas Muda tingkat Kwartir Cabang Banyumas.',
        badgeText: 'Dokumentasi Kegiatan',
        kind: 'activity',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 5,
    cat: 'leadership',
    tag: 'Organisasi · Pramuka',
    title: 'Dewan Ambalan',
    org: 'SMK Telkom Purwokerto',
    description:
      'Mengorganisir dan memimpin perkemahan, sesi pelatihan kepemimpinan, serta kegiatan lapangan bagi pramuka Penggalang di Purwokerto.',
    year: '2025 – 2026',
    Icon: Users,
    previewSrc: dewanActivityImg,
    previewLabel: '2 Foto Tim',
    media: [
      {
        src: dewanActivityImg,
        title: 'Dewan Ambalan SMK Telkom Purwokerto — Kegiatan & Prestasi',
        subtitle: 'Pramuka SMK Telkom Purwokerto · 2025 – 2026',
        category: 'Organisasi · Pramuka',
        year: '2025 – 2026',
        detail: 'Dokumentasi kegiatan lapangan dan raihan piala Dewan Ambalan SMK Telkom Purwokerto (1/2).',
        badgeText: 'Dokumentasi Kegiatan',
        kind: 'activity',
        isPlaceholder: false,
      },
      {
        src: orgImage,
        title: 'Dewan Ambalan SMK Telkom Purwokerto — Formasi Pengurus',
        subtitle: 'Pengurus Organisasi Kepramukaan · 2025 – 2026',
        category: 'Organisasi · Pramuka',
        year: '2025 – 2026',
        detail: 'Foto tim pengurus Dewan Ambalan SMK Telkom Purwokerto (2/2).',
        badgeText: 'Dokumentasi Organisasi',
        kind: 'activity',
        isPlaceholder: false,
      },
    ],
  },
  {
    id: 6,
    cat: 'competition',
    tag: 'Olahraga · Basket',
    title: 'Juara 3 Dandim Cup 2026 — Atlet Basket Kompetitif',
    org: 'Tim Basket Moklet · SMK Telkom Purwokerto',
    description:
      'Meraih Juara 3 pada turnamen basket Dandim Cup 2026 bersama skuad tim basket Moklet (SMK Telkom Purwokerto), melatih kerja sama tim taktis, ketahanan fisik, serta pengambilan keputusan cepat di bawah tekanan.',
    year: '2025 – 2026',
    Icon: Dribbble,
    previewSrc: basketballImg,
    previewLabel: 'Juara 3 Dandim',
    media: [
      {
        src: basketballImg,
        title: 'Juara 3 Dandim Cup 2026 — Tim Basket Moklet (#15)',
        subtitle: 'SMK Telkom Purwokerto · Turnamen Basket Regional',
        category: 'Olahraga · Basket',
        year: '2026',
        detail: 'Dokumentasi skuad Tim Basket Moklet & Muhammad Hasbi Takumi (#15) bersama trofi Juara 3 Dandim Cup 2026.',
        badgeText: 'Dokumentasi Juara 3',
        kind: 'activity',
        isPlaceholder: false,
      },
    ],
  },
]

const EXP_FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'competition', label: 'Kompetisi & Olahraga' },
  { key: 'leadership', label: 'Kepemimpinan & Org' },
]

function ExpCard(props) {
  const { tag, title, org, description, year, previewSrc, previewLabel, delay, onOpen } = props
  const ref = useRef()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('hb-visible'), delay)
        }
      },
      { threshold: 0.08 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div ref={ref} className="hb-fade">
      <div className="group relative pl-8 sm:pl-12">
        {/* Timeline dot */}
        <div className="absolute left-[-5px] top-6 w-4 h-4 rounded-full bg-white dark:bg-[#0B1220] border-[4px] border-[#2563EB] z-10 transition-transform duration-300 group-hover:scale-125" />

        {/* Clickable Card */}
        <div
          role="button"
          tabIndex={0}
          onClick={onOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onOpen()
            }
          }}
          aria-label={`Lihat dokumentasi ${title}`}
          className="cursor-pointer p-5 sm:p-6 rounded-2xl bg-white/90 dark:bg-white/[0.04] backdrop-blur-sm border border-slate-200 dark:border-white/10 hover:shadow-xl hover:shadow-blue-500/10 hover:border-[#2563EB]/60 dark:hover:border-blue-500/50 hover:-translate-y-1 transition-all duration-300 relative z-10 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <p className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#2563EB] dark:text-blue-400">
                  {tag}
                </p>
                <span className="text-[11px] font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-500/10 px-2.5 py-0.5 rounded-md border border-blue-100 dark:border-blue-500/20">
                  {year}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <span className="p-2.5 bg-blue-50 dark:bg-blue-500/10 text-[#2563EB] dark:text-blue-400 rounded-xl border border-blue-100 dark:border-blue-500/20 shrink-0 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                  <props.Icon className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors duration-300 leading-snug">
                    {title}
                  </h3>
                  {org && (
                    <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                      {org}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Thumbnail Preview Pill */}
            <div className="hidden sm:flex flex-col items-end gap-1.5 shrink-0">
              <div className="relative w-24 h-16 rounded-xl overflow-hidden border border-slate-200 dark:border-white/15 bg-slate-900 shadow-sm">
                <img
                  src={previewSrc}
                  alt={previewLabel}
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                />
                <div className="absolute inset-0 bg-slate-950/35 group-hover:bg-slate-950/15 transition-colors flex items-center justify-center">
                  <Eye className="w-4 h-4 text-white drop-shadow" />
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors">
                {previewLabel}
              </span>
            </div>
          </div>

          <p className="mt-3.5 text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
            {description}
          </p>

          <div className="mt-3.5 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs font-bold text-[#2563EB] dark:text-blue-400">
            <span className="inline-flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5" />
              Klik untuk lihat foto / sertifikat
            </span>
            <span className="sm:hidden text-[10px] uppercase tracking-wider text-slate-400">
              {previewLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  const [filter, setFilter] = useState('all')
  const [lightboxItems, setLightboxItems] = useState([])
  const [lightboxIndex, setLightboxIndex] = useState(null)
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

  const visibleExperiences =
    filter === 'all' ? EXPERIENCES : EXPERIENCES.filter((exp) => exp.cat === filter)

  const openExperienceMedia = (mediaList, startIndex = 0) => {
    setLightboxItems(mediaList)
    setLightboxIndex(startIndex)
  }

  return (
    <section
      id="experience"
      className="scroll-mt-20 relative py-14 md:py-24 overflow-x-clip bg-white dark:bg-[#0B1220]"
    >
      {/* Architectural Grid Background */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-50 dark:opacity-30"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(128, 128, 128, 0.12) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(128, 128, 128, 0.12) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Ambient Watermark */}
      <div
        aria-hidden
        className="absolute top-12 right-0 pointer-events-none overflow-hidden z-0 select-none opacity-[0.03] dark:opacity-[0.025]"
      >
        <span className="text-[11vw] font-black uppercase italic tracking-tighter leading-none text-slate-900 dark:text-white">
          PERJALANAN
        </span>
      </div>

      <div className="relative z-10 px-6 sm:px-10 lg:px-12 max-w-[1400px] w-full mx-auto">
        {/* Header */}
        <div ref={headRef} className="hb-fade mb-12">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            <span className="text-[11px] font-bold tracking-[2.5px] uppercase text-[#2563EB] dark:text-blue-400">
              02 // Jejak Langkah
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 dark:text-white uppercase leading-[0.98]">
                Pengalaman &amp;{' '}
                <span className="italic text-[#2563EB] dark:text-blue-400">Prestasi.</span>
              </h2>
              <p className="mt-3 text-base sm:text-lg font-medium text-slate-600 dark:text-slate-400 max-w-2xl">
                Klik kartu mana saja untuk melihat dokumentasi kegiatan, dashboard sistem, maupun sertifikat resminya.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {EXP_FILTERS.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all duration-200 ${
                    filter === key
                      ? 'bg-[#2563EB] border-[#2563EB] text-white shadow-md shadow-blue-500/25'
                      : 'bg-white/80 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-[#2563EB] dark:hover:border-blue-500 hover:text-[#2563EB] dark:hover:text-blue-400'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px] gap-12 lg:gap-16 items-start">
          {/* Kolom Kiri: Timeline Pengalaman & Prestasi */}
          <div className="relative">
            <div className="absolute left-[1.5px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#2563EB] via-slate-300 dark:via-white/15 to-transparent" />
            <div className="flex flex-col gap-5">
              {visibleExperiences.map((exp, i) => (
                <ExpCard
                  key={exp.id}
                  {...exp}
                  delay={Math.min(i * 60, 240)}
                  onOpen={() => openExperienceMedia(exp.media, 0)}
                />
              ))}
            </div>
          </div>

          {/* Kolom Kanan: Interactive Spotlight Cards */}
          <div className="flex flex-col gap-6 w-full max-w-md mx-auto lg:mx-0 lg:ml-auto lg:sticky lg:top-28">
            {/* SPOTLIGHT 1 - Dewan Ambalan & Tunas Muda */}
            <button
              type="button"
              onClick={() =>
                openExperienceMedia([...EXPERIENCES[4].media, ...EXPERIENCES[3].media], 0)
              }
              className="relative w-full group text-left rounded-3xl border border-slate-200 dark:border-white/15 overflow-hidden shadow-xl bg-[#0B1220] aspect-[4/3] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              <img
                src={dewanActivityImg}
                alt="Dewan Ambalan SMK Telkom Purwokerto"
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-slate-950/75 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur flex items-center gap-1.5 border border-white/15">
                <Eye className="w-3 h-3 text-blue-400" />
                3 Galeri Organisasi
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent">
                <p className="text-blue-400 text-[11px] font-bold tracking-widest uppercase mb-1">
                  Kepemimpinan &amp; Protokol
                </p>
                <p className="text-white text-sm sm:text-base font-bold">
                  Dewan Ambalan &amp; Pasukan Tunas Muda
                </p>
              </div>
            </button>

            {/* SPOTLIGHT 2 - LKS & Competition Highlight */}
            <button
              type="button"
              onClick={() =>
                openExperienceMedia(
                  [...EXPERIENCES[0].media, ...EXPERIENCES[1].media, ...EXPERIENCES[2].media],
                  0
                )
              }
              className="relative w-full group text-left rounded-3xl border border-slate-200 dark:border-white/15 overflow-hidden shadow-xl bg-[#0B1220] aspect-[4/3] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              <img
                src={lksCertImg}
                alt="Galeri LKS Robotika & JHIC"
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-slate-950/75 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur flex items-center gap-1.5 border border-white/15">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                {EXPERIENCES[0].media.length + EXPERIENCES[1].media.length + EXPERIENCES[2].media.length} Galeri Pilihan
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-slate-950/95 via-slate-950/65 to-transparent">
                <p className="text-blue-400 text-[11px] font-bold tracking-widest uppercase mb-1">
                  Kompetisi &amp; Riset
                </p>
                <p className="text-white text-sm sm:text-base font-bold flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-blue-400 shrink-0" />
                  LKS Jateng, JHIC &amp; OPSI 2026
                </p>
              </div>
            </button>

            {/* Quick Gallery Strip */}
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10">
              <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-slate-500 dark:text-slate-400 mb-2.5 px-1">
                Pintasan Galeri Cepat
              </p>
              <div className="grid grid-cols-6 gap-2">
                {EXPERIENCES.map((exp) => (
                  <button
                    key={exp.id}
                    type="button"
                    title={exp.title}
                    onClick={() => openExperienceMedia(exp.media, 0)}
                    className="group relative aspect-square rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 hover:border-[#2563EB] transition-all focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  >
                    <img
                      src={exp.previewSrc}
                      alt={exp.previewLabel}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ImageLightbox
        items={lightboxItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  )
}
