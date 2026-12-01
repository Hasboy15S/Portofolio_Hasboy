import { useState, useEffect, useRef, useMemo } from 'react'
import { ArrowUpRight, ZoomIn, Search, X, Globe, FolderGit2, Layers } from 'lucide-react'
import ImageLightbox from '../ImageLightbox/ImageLightbox'

import stematelImg from '../../assets/projects/stematelnextgen.png'
import melonHydroImg from '../../assets/projects/melonhydro.png'
import takuFlowImg from '../../assets/projects/takuflow.jpg'
import lifeQuestImg from '../../assets/projects/lifequest.png'
import batikLabImg from '../../assets/projects/batiklab.png'
import stelAgentImg from '../../assets/projects/stelagent.png'
import hatakuBotImg from '../../assets/projects/hatakubot.png'
import absensiWebImg from '../../assets/projects/absensi-web.png'
import takuBoothImg from '../../assets/projects/takubooth.png'
import tokoPromptImg from '../../assets/projects/tokoprompt.png'
import takuTeiImg from '../../assets/projects/takutei.png'
import nofficeImg from '../../assets/projects/noffice.png'
import nusatopiaImg from '../../assets/projects/nusatopia.png'
import arcaneCasterImg from '../../assets/projects/arcane-caster.png'
import handFrameImg from '../../assets/projects/handframe-ai.png'
import voiceTutorImg from '../../assets/projects/voice-tutor.png'
import takuDoImg from '../../assets/projects/takudo.png'
import tamiverImg from '../../assets/projects/tamiver.png'
import logPulseImg from '../../assets/projects/logpulse.png'
import iotEnclosureImg from '../../assets/projects/3d-iot-enclosure.png'
import webPorto3dImg from '../../assets/projects/webporto3d.png'
import posKasirImg from '../../assets/projects/pos-kasir.png'
import auraSoundboxImg from '../../assets/projects/aura-soundbox.png'
import lineFollowerImg from '../../assets/projects/line-follower.png'
import hatakuImg from '../../assets/projects/hataku.png'

const PROJECTS = [
  {
    id: 1,
    code: '01 // WEB & INFRA PRODUKSI',
    title: 'StematelNextGen',
    subtitle: 'Platform Sekolah, LMS & Papan Peringkat Gamifikasi',
    role: 'Pengembang Full-Stack & Infrastruktur · 2026',
    desc: 'Platform digital, LMS, serta sistem informasi SMK Telkom Purwokerto yang dibangun dengan Next.js, Three.js, dan arsitektur keamanan berstandar produksi plus uji beban k6 untuk JHIC 2026.',
    tags: ['Next.js', 'AI SDK', 'Three.js', 'k6 Load Test'],
    cats: ['web', 'ai'],
    previewImg: stematelImg,
    link: 'https://stematelnextgen.vercel.app',
    ctaLabel: 'Kunjungi Situs',
    isLive: true,
    featured: true,
  },
  {
    id: 2,
    code: '02 // IOT & COMPUTER VISION',
    title: 'HydroVision AI (MelonHydro)',
    subtitle: 'Sistem Hidroponik Dutch Bucket Tenaga Surya Otomatis',
    role: 'Ketua Peneliti & Engineer IoT · OPSI 2026',
    desc: 'Lolos seleksi proposal nasional OPSI 2026; dashboard monitoring hidroponik real-time pH, EC nutrisi, kontrol pompa/irigasi ESP32, Firebase RTDB, serta live AI deteksi penyakit daun YOLO.',
    tags: ['ESP32', 'Firebase RTDB', 'YOLO Vision', 'OPSI 2026'],
    cats: ['iot', 'ai'],
    previewImg: melonHydroImg,
    link: 'https://www.melonhydro.my.id/',
    ctaLabel: 'Kunjungi Situs',
    isLive: true,
    featured: true,
  },
  {
    id: 3,
    code: '03 // AI MULTI-PREDICTOR',
    title: 'TakuFlow',
    subtitle: 'Prediktor Kepribadian & Cek Stunting Anak Status Gizi WHO',
    role: 'Pengembang Full-Stack & Machine Learning · 2026',
    desc: 'Platform web analisis real-time bertenaga model Machine Learning terlatih untuk memprediksi karakter kepribadian serta mendeteksi status gizi & risiko stunting anak sesuai standar WHO.',
    tags: ['Machine Learning', 'Python', 'React', 'WHO Z-Score'],
    cats: ['ai', 'web'],
    previewImg: takuFlowImg,
    link: 'https://www.takuflow.my.id/',
    ctaLabel: 'Kunjungi Situs',
    isLive: true,
    featured: true,
  },
  {
    id: 4,
    code: '04 // GAMIFIED PRODUCTIVITY',
    title: 'LifeQuest',
    subtitle: 'Platform Produktivitas RPG untuk Software Engineer',
    role: 'Pengembang Full-Stack · 2026',
    desc: 'Mengubah alur kerja developer menjadi petualangan RPG interaktif — naik level skill coding dengan menyelesaikan task, merilis fitur, dan membangun kebiasaan produktif.',
    tags: ['RPG Gamification', 'Full-Stack Web', 'UI/UX', 'Productivity'],
    cats: ['web', 'game'],
    previewImg: lifeQuestImg,
    link: 'https://lifequest.web.id/',
    ctaLabel: 'Kunjungi Situs',
    isLive: true,
    featured: true,
  },
  {
    id: 5,
    code: '05 // KOMPUTASI GEOMETRIS',
    title: 'BatikLab',
    subtitle: 'Studio Desain Batik Digital Berbasis Matematika Parametrik',
    role: 'Pengembang Web & Algoritma · 2026',
    desc: 'Platform open-source yang memadukan seni tradisi batik Nusantara dengan komputasi matematika parametrik untuk merancang motif seamless tiling + bantuan AI.',
    tags: ['Parametric Math', 'SVG / Canvas', 'AI Assist', 'React'],
    cats: ['web', 'ai'],
    previewImg: batikLabImg,
    link: 'https://batiklab.hasboyy.my.id/',
    ctaLabel: 'Kunjungi Situs',
    isLive: true,
  },
  {
    id: 6,
    code: '06 // ENTERPRISE MULTI-AGENT',
    title: 'STELAGENT (AICosystem)',
    subtitle: 'Appliance Multi-Agent AI Lokal + Kantor Isometrik 3D',
    role: 'AI Systems & Frontend Engineer · 2026',
    desc: 'Hub kecerdasan multi-agent air-gapped dengan React Three Fiber 3D Office, FastAPI, Intel NPU 48 TOPS, dan model LLM lokal (Qwen 2.5 / Hermes 3) untuk otomasi penjualan & SPK.',
    tags: ['FastAPI', 'Qwen 2.5 / Hermes 3', 'Three.js 3D', 'Multi-Agent'],
    cats: ['ai', 'web'],
    previewImg: stelAgentImg,
    ctaLabel: 'Lihat Pratinjau',
  },
  {
    id: 7,
    code: '07 // AUTONOMOUS AI BOT',
    title: 'HatakuBot (Study Coach)',
    subtitle: 'Asisten AI Otonom 24/7 via WhatsApp & Telegram',
    role: 'AI Agent & Backend Developer · 2026',
    desc: 'Asisten pribadi & pelatih belajar TKA/SNBT berarsitektur dual-engine (Gemini API + Hermes Agent CLI) dengan integrasi Google Drive OAuth, bank kesalahan, dan tryout bertimer.',
    tags: ['Gemini API', 'Hermes Agent', 'Google Drive OAuth', 'WA & Telegram'],
    cats: ['ai', 'web'],
    previewImg: hatakuBotImg,
    link: 'https://github.com/Hasboy15S/Mp1_AiAgent_Chatbot',
    ctaLabel: 'Lihat di GitHub',
  },
  {
    id: 8,
    code: '08 // COMPUTER VISION',
    title: 'AbsensiYolo & Absensi Wajah',
    subtitle: 'Sistem Presensi Pengenalan Wajah Real-Time & Kiosk',
    role: 'AI & Backend Developer · 2026',
    desc: 'Sistem presensi otomatis menggunakan deteksi wajah OpenCV YuNet, embedding SFace 128-dim, YOLOv8, konfirmasi multi-frame, dashboard admin FastAPI, serta mode kiosk layar penuh.',
    tags: ['OpenCV YuNet', 'SFace / YOLOv8', 'FastAPI', 'SQLite'],
    cats: ['ai', 'web'],
    previewImg: absensiWebImg,
    link: 'https://github.com/Hasboy15S/CameraAbesensiPython',
    ctaLabel: 'Lihat di GitHub',
  },
  {
    id: 9,
    code: '09 // BROWSER VISION',
    title: 'TakuBooth Studio',
    subtitle: 'Virtual Photobox & Pembuat Photostrip Privasi Penuh',
    role: 'Frontend & Computer Vision Dev · 2026',
    desc: 'Aplikasi photobox langsung di browser tanpa upload server: gesture snap MediaPipe, 6 bingkai estetik, AI background, countdown suara shutter, dan ekspor photostrip PNG/GIF.',
    tags: ['React', 'MediaPipe', 'Tailwind CSS', 'GIF.js'],
    cats: ['web', 'ai'],
    previewImg: takuBoothImg,
    link: 'https://github.com/Hasboy15S/WebTakubooth',
    ctaLabel: 'Lihat di GitHub',
  },
  {
    id: 10,
    code: '10 // AI WEBSITE BUILDER',
    title: 'TokoPrompt (TakuAi)',
    subtitle: 'AI Website Builder Instan untuk UMKM Indonesia',
    role: 'Full-Stack Next.js & AI Engineer · 2026',
    desc: 'Cukup deskripsikan usaha dalam 5 langkah atau chat santai, sistem AI menyusun SiteConfig tervalidasi Zod menjadi toko online lengkap dengan katalog & checkout WhatsApp.',
    tags: ['Next.js', 'AI SiteConfig', 'Zod', 'Tailwind CSS'],
    cats: ['ai', 'web'],
    previewImg: tokoPromptImg,
    ctaLabel: 'Lihat Pratinjau',
  },
  {
    id: 11,
    code: '11 // RESTAURANT PLATFORM',
    title: 'TakuTei Resto',
    subtitle: 'All-in-One POS, Kitchen Display (KDS) & Self-Order QR',
    role: 'Full-Stack Developer · 2026',
    desc: 'Platform operasional restoran terintegrasi: scan QR self-order meja, Kitchen Display System real-time via Socket.IO, pembayaran Midtrans QRIS, kasir, dan KPI owner.',
    tags: ['Next.js', 'Express', 'Socket.IO', 'Midtrans QRIS'],
    cats: ['web'],
    previewImg: takuTeiImg,
    link: 'https://github.com/Hasboy15S/TakuTei_RestoWeb',
    ctaLabel: 'Lihat di GitHub',
  },
  {
    id: 12,
    code: '12 // ENTERPRISE OFFLINE-FIRST',
    title: 'Noffice (Notaris & PPAT)',
    subtitle: 'Sistem Manajemen Kantor Notaris Offline-First + Local AI',
    role: 'Full-Stack Developer · 2026',
    desc: 'Solusi manajemen digital 100% offline & LAN-ready untuk kantor Notaris/PPAT dengan penomoran akta otomatis, pelacakan berkas fisik, cetak tanda terima, dan Local AI.',
    tags: ['React', 'Express', 'Better-SQLite3', 'Local AI'],
    cats: ['web', 'ai'],
    previewImg: nofficeImg,
    link: 'https://github.com/d1fy5/Noffice',
    ctaLabel: 'Lihat di GitHub',
  },
  {
    id: 13,
    code: '13 // GAME & API',
    title: 'Nusatopia',
    subtitle: 'Game Simulasi Pertanian & Kota 2D Budaya Indonesia',
    role: 'Full-Stack Game Developer · 2026',
    desc: 'Game simulasi bertani, crafting, cuaca dinamis, dan pembangunan kota bertema Nusantara berbasis Phaser.js dengan dukungan REST API Laravel & MongoDB.',
    tags: ['Phaser.js', 'Laravel', 'MongoDB', 'REST API'],
    cats: ['game', 'web'],
    previewImg: nusatopiaImg,
    link: 'https://github.com/Hasboy15S/Nusatopia',
    ctaLabel: 'Lihat di GitHub',
  },
  {
    id: 14,
    code: '14 // GESTURE RPG GAME',
    title: 'Arcane Caster (CamGame)',
    subtitle: 'Game RPG Webcam Menggunakan Gestur Tangan Real-Time',
    role: 'Game & Vision Developer · 2026',
    desc: 'Game aksi fantasi interaktif berbasis webcam di mana pemain melancarkan sihir menggunakan gestur tangan langsung melalui MediaPipe Tasks Vision & React.',
    tags: ['MediaPipe Vision', 'React', 'Tailwind CSS', 'Webcam Game'],
    cats: ['game', 'ai'],
    previewImg: arcaneCasterImg,
    link: 'https://github.com/Hasboy15S/WebPythonGameCam',
    ctaLabel: 'Lihat di GitHub',
  },
  {
    id: 15,
    code: '15 // GESTURE CAMERA HUD',
    title: 'HandFrame AI',
    subtitle: 'Kamera Viewfinder Jari Neon HUD & Auto-Snapshot',
    role: 'Computer Vision Developer · 2026',
    desc: 'Deteksi 21 titik posisi tangan secara real-time dengan MediaPipe Hands & OpenCV Python membentuk kotak viewfinder neon yang otomatis memotret saat ditahan.',
    tags: ['MediaPipe Hands', 'OpenCV', 'Python', 'HTML5 Canvas'],
    cats: ['ai', 'web'],
    previewImg: handFrameImg,
    link: 'https://github.com/Hasboy15S/HandFrame-AI',
    ctaLabel: 'Lihat di GitHub',
  },
  {
    id: 16,
    code: '16 // SOCRATIC VOICE AI',
    title: 'TKA Voice Tutor',
    subtitle: 'Tutor Suara AI Interaktif Persiapan TKA SMA/SMK',
    role: 'Full-Stack & AI Engineer · 2026',
    desc: 'Sparring suara interaktif berbasis Socratic FSM Engine, WebSockets, papan coretan live AI-siswa, dan rendering rumus matematika KaTeX.',
    tags: ['WebSockets', 'Socratic FSM', 'KaTeX', 'Express'],
    cats: ['ai', 'web'],
    previewImg: voiceTutorImg,
    ctaLabel: 'Lihat Pratinjau',
  },
  {
    id: 17,
    code: '17 // MOBILE & PRODUCTIVITY',
    title: 'TakuDo App',
    subtitle: 'Aplikasi Android & Web Habit Enforcer + Keuangan Pribadi',
    role: 'Mobile & Frontend Developer · 2026',
    desc: 'Aplikasi mobile-first offline-first dengan Capacitor Android, progress ring, kalender mingguan WIB, habit enforcer launcher, serta pencatatan keuangan pribadi.',
    tags: ['React', 'Capacitor Android', 'Tailwind CSS', 'Offline-First'],
    cats: ['web'],
    previewImg: takuDoImg,
    ctaLabel: 'Lihat Pratinjau',
  },
  {
    id: 18,
    code: '18 // SERVER MANAGEMENT',
    title: 'TamiVer (Tamiser)',
    subtitle: 'Web-Based Minecraft Server Manager & Console Live',
    role: 'Python & FastAPI Developer · 2026',
    desc: 'Dashboard web ringan untuk mengubah PC menjadi server Minecraft: konsol real-time WebSocket, installer versi PaperMC otomatis, monitoring CPU/RAM, dan tunnel WAN.',
    tags: ['Python', 'FastAPI', 'WebSockets', 'PaperMC'],
    cats: ['web'],
    previewImg: tamiverImg,
    link: 'https://github.com/Hasboy15S/TamiVer',
    ctaLabel: 'Lihat di GitHub',
  },
  {
    id: 19,
    code: '19 // TELEMETRY & INFRA',
    title: 'LogPulse Infrastructure',
    subtitle: 'Hub Telemetri Log API Real-Time & Rate Limiter',
    role: 'Backend & Systems Developer · 2026',
    desc: 'Platform observabilitas API dengan SSE Live Stream, rate limiting, async log queue, SQLite WAL mode, pemantauan error 4xx/5xx, dan rata-rata latensi.',
    tags: ['TypeScript', 'React', 'SQLite WAL', 'SSE Stream'],
    cats: ['web'],
    previewImg: logPulseImg,
    ctaLabel: 'Lihat Pratinjau',
  },
  {
    id: 20,
    code: '20 // 3D CAD & IOT',
    title: 'IoT Enclosure Generator',
    subtitle: 'Generator Casing 3D Siap Cetak (.STL) untuk Komponen IoT',
    role: '3D Web & CAD Engineer · 2026',
    desc: 'Aplikasi web yang mengubah daftar modul IoT (ESP32, ultrasonik, OLED) atau prompt AI menjadi desain casing 3D shell & lid siap cetak berformat .STL.',
    tags: ['Three.js', 'Manifold-3D WASM', 'React 19', 'Zod'],
    cats: ['iot', 'web'],
    previewImg: iotEnclosureImg,
    ctaLabel: 'Lihat Pratinjau',
  },
  {
    id: 21,
    code: '21 // 3D INTERACTIVE WEB',
    title: 'WebPorto3D',
    subtitle: 'Eksperimen Portofolio Web 3D Interaktif',
    role: 'Frontend 3D Developer · 2026',
    desc: 'Portofolio bergaya terminal & model komponen hardware 3D interaktif menggunakan Next.js 16, React Three Fiber, Drei, dan Framer Motion.',
    tags: ['Next.js 16', 'React Three Fiber', 'Three.js', 'Tailwind v4'],
    cats: ['web'],
    previewImg: webPorto3dImg,
    link: 'https://github.com/Hasboy15S/WebPorto3D',
    ctaLabel: 'Lihat di GitHub',
  },
  {
    id: 22,
    code: '22 // UKK 2026 FULL-STACK PHP',
    title: 'POS Kasir Restoran',
    subtitle: 'Sistem Kasir POS PHP Murni, MySQL PDO & PHPUnit',
    role: 'Full-Stack PHP Developer · UKK 2026',
    desc: 'Proyek UKK SMK Pemrogram Junior: login berbasis peran Admin/Kasir, CRUD menu, keranjang interaktif, diskon bertingkat, pajak 10% server-side, dan 19 unit test lulus.',
    tags: ['PHP 8', 'MySQL PDO', 'Bootstrap 5', 'PHPUnit'],
    cats: ['web'],
    previewImg: posKasirImg,
    ctaLabel: 'Lihat Pratinjau',
  },
  {
    id: 23,
    code: '23 // EMBEDDED AUDIO IOT',
    title: 'AURA Soundbox',
    subtitle: 'Kasir Pintar IoT & Soundbox Notifikasi Suara Pembayaran',
    role: 'Embedded & Backend Developer · 2026',
    desc: 'Perangkat keras notifikasi suara transaksi non-tunai real-time yang mengintegrasikan mikrokontroler ESP32, pembaca NFC PN532, audio I2S MAX98357A, dan WebSockets.',
    tags: ['ESP32', 'PN532 NFC', 'MAX98357A', 'WebSockets'],
    cats: ['iot'],
    previewImg: auraSoundboxImg,
    ctaLabel: 'Lihat Pratinjau',
  },
  {
    id: 24,
    code: '24 // EMBEDDED ROBOTICS',
    title: 'ESP32 Line Follower',
    subtitle: 'Firmware Robot Line Follower & Driver TB6612FNG',
    role: 'Robotics Firmware Developer · 2026',
    desc: 'Pengembangan firmware kendali motor dual H-Bridge TB6612FNG dengan modulasi kecepatan PWM 8-bit pada ESP32 DevKit menggunakan C++ dan PlatformIO.',
    tags: ['ESP32', 'C++', 'PlatformIO', 'TB6612FNG'],
    cats: ['iot'],
    previewImg: lineFollowerImg,
    ctaLabel: 'Lihat Pratinjau',
  },
  {
    id: 25,
    code: '25 // PERSONAL PORTFOLIO',
    title: 'hataku.my.id',
    subtitle: 'Portofolio Personal & Pusat Karya Digital',
    role: 'Pengembang Web · 2026',
    desc: 'Website portofolio personal ini dengan mekanik peel-off Hero, scroll reveal split About, tema gelap/terang, galeri sertifikat interaktif, dan optimasi SEO.',
    tags: ['React 19', 'Tailwind CSS', 'Framer Motion', 'Lenis'],
    cats: ['web'],
    previewImg: hatakuImg,
    link: 'https://hataku.my.id',
    ctaLabel: 'Kunjungi Situs',
    isLive: true,
  },
]

const FILTER_DEFS = [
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
    previewImg,
    link,
    ctaLabel,
    isLive,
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
      { threshold: 0.05, rootMargin: '80px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  const cardFooterAction = link ? (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#2563EB] dark:text-blue-400 hover:underline no-underline w-fit group/link"
    >
      {isLive ? <Globe className="w-3.5 h-3.5" /> : <FolderGit2 className="w-3.5 h-3.5" />}
      {ctaLabel}
      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
    </a>
  ) : (
    <button
      type="button"
      onClick={onPreview}
      className="mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#2563EB] dark:text-blue-400 hover:underline bg-transparent border-none p-0 cursor-pointer w-fit"
    >
      <ZoomIn className="w-3.5 h-3.5" />
      {ctaLabel}
    </button>
  )

  return (
    <article ref={wrapRef} className={`hb-fade group ${className}`}>
      <div className="flex flex-col h-full rounded-[1.75rem] bg-white dark:bg-[#0E1628] border border-slate-200 dark:border-white/10 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_55px_-25px_rgba(37,99,235,0.45)] dark:hover:shadow-[0_28px_55px_-25px_rgba(37,99,235,0.28)] hover:border-blue-400 dark:hover:border-blue-500/60">
        {/* Clickable Screenshot Preview */}
        <button
          type="button"
          onClick={onPreview}
          aria-label={`Perbesar pratinjau ${title}`}
          className={`relative w-full text-left overflow-hidden bg-[#0B1220] border-b border-slate-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#2563EB] ${
            featured ? 'aspect-[16/9]' : 'aspect-[16/10]'
          }`}
        >
          <img
            src={previewImg}
            alt={`Pratinjau ${title}`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/85 via-[#0B1220]/10 to-[#0B1220]/30 pointer-events-none" />

          {/* Top badges */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
            <span className="px-2.5 py-1 rounded-md bg-slate-950/80 border border-white/15 text-[10px] font-bold tracking-wider text-slate-200 backdrop-blur">
              {code}
            </span>
            <div className="flex items-center gap-1.5">
              {isLive && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold tracking-wider backdrop-blur">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  LIVE
                </span>
              )}
              {featured && (
                <span className="px-2.5 py-1 rounded-md bg-[#2563EB] text-white text-[10px] font-black tracking-widest shadow-lg">
                  UNGGULAN
                </span>
              )}
            </div>
          </div>

          {/* Bottom-right zoom badge */}
          <span className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/80 group-hover:bg-[#2563EB] text-white text-[11px] font-bold border border-white/20 backdrop-blur transition-colors shadow-lg">
            <ZoomIn className="w-3.5 h-3.5" />
            Pratinjau
          </span>
        </button>

        {/* Body */}
        <div className="p-5 sm:p-6 flex flex-col flex-1">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {tags.map((t) => (
              <span
                key={t}
                className="px-2.5 py-0.5 rounded-md bg-blue-50 dark:bg-blue-900/25 text-[#2563EB] dark:text-blue-400 text-[10px] sm:text-[11px] font-bold tracking-wide border border-blue-100/80 dark:border-blue-500/20"
              >
                {t}
              </span>
            ))}
          </div>

          <h3
            className={`font-black tracking-tight text-slate-900 dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-blue-400 transition-colors leading-snug ${
              featured ? 'text-xl sm:text-2xl' : 'text-lg'
            }`}
          >
            {title}
          </h3>
          {subtitle && (
            <p className="mt-1 text-xs sm:text-sm font-bold text-[#2563EB] dark:text-blue-400 leading-snug">
              {subtitle}
            </p>
          )}
          {role && (
            <p className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {role}
            </p>
          )}

          <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium flex-1">
            {desc}
          </p>

          {cardFooterAction}
        </div>
      </div>
    </article>
  )
}

export default function Portfolio() {
  const [active, setActive] = useState('all')
  const [query, setQuery] = useState('')
  const [previewIndex, setPreviewIndex] = useState(null)
  const headRef = useRef()

  useEffect(() => {
    const el = headRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && el.classList.add('hb-visible'),
      { threshold: 0.08 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const counts = useMemo(() => {
    const map = { all: PROJECTS.length, web: 0, ai: 0, iot: 0, game: 0 }
    PROJECTS.forEach((p) => {
      p.cats.forEach((c) => {
        if (map[c] !== undefined) map[c] += 1
      })
    })
    return map
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PROJECTS.filter((p) => {
      const matchCat = active === 'all' || p.cats.includes(active)
      if (!matchCat) return false
      if (!q) return true
      const haystack = `${p.title} ${p.subtitle} ${p.desc} ${p.tags.join(' ')}`.toLowerCase()
      return haystack.includes(q)
    })
  }, [active, query])

  const lightboxItems = useMemo(
    () =>
      filtered.map((p) => ({
        src: p.previewImg,
        title: `${p.title} — ${p.subtitle}`,
        subtitle: p.role,
        category: p.code,
        year: '2026',
        detail: p.desc,
        link: p.link,
        linkLabel: p.isLive ? 'Kunjungi Website Live' : 'Buka Repository GitHub',
        badgeText: p.isLive ? 'Website Live' : 'Pratinjau UI Proyek',
        kind: 'activity',
        isPlaceholder: false,
      })),
    [filtered]
  )

  const showFeaturedLayout = active === 'all' && !query.trim()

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
        <div ref={headRef} className="hb-fade mb-10">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            <span className="text-[11px] font-bold tracking-[2.5px] uppercase text-[#2563EB] dark:text-blue-400">
              04 // Arsip Karya &amp; Riset
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 dark:text-white uppercase leading-[0.98]">
                Semua <span className="italic text-[#2563EB] dark:text-blue-400">Proyek.</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg font-medium text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                Seluruh {PROJECTS.length} proyek dari portofolio live maupun workspace{' '}
                <code className="text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/10 font-mono">
                  C:\Hasboy
                </code>{' '}
                — klik pratinjau gambar proyek mana saja untuk melihat tampilan layar penuh.
              </p>
            </div>

            {/* Search bar */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari proyek atau tech stack..."
                aria-label="Cari proyek"
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/15 text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] dark:focus:border-blue-500 transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-900 dark:hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Filter pills with live counts */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {FILTER_DEFS.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActive(key)}
                  className={`
                    inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all duration-200 active:scale-95
                    ${
                      active === key
                        ? 'bg-[#2563EB] border-[#2563EB] text-white shadow-md shadow-blue-500/25'
                        : 'bg-white/80 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-[#2563EB] dark:hover:border-blue-500 hover:text-[#2563EB] dark:hover:text-blue-400'
                    }
                  `}
                >
                  <span>{label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-md font-extrabold ${
                      active === key
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {counts[key]}
                  </span>
                </button>
              ))}
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400">
              <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
              Menampilkan {filtered.length} dari {PROJECTS.length} proyek
            </span>
          </div>
        </div>

        {/* Grid proyek: 4 unggulan (2 cols each) + sisanya dalam grid 4 kolom */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p, i) => (
              <ProjectCard
                key={p.id}
                {...p}
                featured={showFeaturedLayout && p.featured}
                delay={Math.min((i % 8) * 50, 250)}
                className={showFeaturedLayout && p.featured ? 'md:col-span-2 lg:col-span-2' : ''}
                onPreview={() => setPreviewIndex(i)}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center rounded-3xl border border-dashed border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-white/[0.02]">
            <p className="text-base font-bold text-slate-700 dark:text-slate-300">
              Tidak ada proyek yang cocok dengan pencarian &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setActive('all')
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-[#2563EB] text-white text-xs font-bold"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* GitHub CTA */}
        <div className="mt-16 text-center">
          <a
            href="https://github.com/Hasboy15S"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-slate-200 dark:border-white/10 text-[15px] font-bold text-slate-800 dark:text-white hover:border-[#2563EB] dark:hover:border-blue-500 hover:bg-[#2563EB] hover:text-white transition-all duration-300 no-underline shadow-lg hover:shadow-blue-500/30 active:scale-95 group"
          >
            Lihat semua repository di GitHub
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>

      <ImageLightbox
        items={lightboxItems}
        index={previewIndex}
        onClose={() => setPreviewIndex(null)}
        onChangeIndex={setPreviewIndex}
      />
    </section>
  )
}
