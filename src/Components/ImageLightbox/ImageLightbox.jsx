import { useEffect } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ExternalLink, ShieldCheck, Camera, Sparkles } from 'lucide-react'

export default function ImageLightbox({ items = [], index, onClose, onChangeIndex }) {
  const isOpen = index !== null && index >= 0 && index < items.length
  const current = isOpen ? items[index] : null
  const hasMultiple = items.length > 1

  useEffect(() => {
    if (!isOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasMultiple) {
        onChangeIndex((index - 1 + items.length) % items.length)
      }
      if (e.key === 'ArrowRight' && hasMultiple) {
        onChangeIndex((index + 1) % items.length)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, index, items.length, hasMultiple, onClose, onChangeIndex])

  return (
    <AnimatePresence>
      {isOpen && current && (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-slate-950/85 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <Motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl bg-[#0B1220] text-white border border-white/15 shadow-[0_30px_100px_-20px_rgba(37,99,235,0.45)] overflow-hidden"
          >
            {/* Subtle architectural grid inside modal */}
            <div
              className="absolute inset-0 pointer-events-none opacity-25"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px),
                                  linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)`,
                backgroundSize: '40px 40px',
              }}
            />

            {/* Header */}
            <div className="relative z-10 flex items-start justify-between gap-4 px-5 sm:px-7 py-4 sm:py-5 border-b border-white/10 bg-slate-950/60">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  {current.category && (
                    <span className="text-[10px] font-bold tracking-[1.5px] uppercase px-2.5 py-1 rounded-md bg-blue-500/15 text-blue-400 border border-blue-500/25">
                      {current.category}
                    </span>
                  )}
                  {current.isPlaceholder ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[1px] uppercase px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/25">
                      <Sparkles className="w-3 h-3" />
                      {current.badgeText || 'Pratinjau Sementara'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[1px] uppercase px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                      {current.kind === 'activity' ? (
                        <Camera className="w-3 h-3" />
                      ) : (
                        <ShieldCheck className="w-3 h-3" />
                      )}
                      {current.badgeText || 'Terverifikasi'}
                    </span>
                  )}
                  {current.year && (
                    <span className="text-[11px] font-semibold text-slate-400">{current.year}</span>
                  )}
                </div>

                <h3 className="text-base sm:text-xl font-black tracking-tight text-white leading-snug">
                  {current.title}
                </h3>
                {current.subtitle && (
                  <p className="text-xs sm:text-sm text-slate-400 font-medium mt-0.5">
                    {current.subtitle}
                  </p>
                )}
              </div>

              <button
                onClick={onClose}
                aria-label="Tutup preview"
                className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-slate-300 hover:text-white transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative z-10 flex items-center justify-center p-4 sm:p-8 bg-gradient-to-b from-slate-950/40 via-[#0B1220] to-blue-950/30 min-h-[280px] sm:min-h-[420px]">
              {hasMultiple && (
                <button
                  onClick={() => onChangeIndex((index - 1 + items.length) % items.length)}
                  aria-label="Sebelumnya"
                  className="absolute left-3 sm:left-5 z-20 p-2.5 rounded-full bg-slate-900/80 hover:bg-[#2563EB] border border-white/15 text-white shadow-lg transition-all active:scale-95"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <div className="relative flex items-center justify-center max-w-full">
                <img
                  src={current.src}
                  alt={current.title}
                  className="max-h-[60vh] w-auto max-w-full object-contain rounded-xl border border-white/10 shadow-2xl bg-slate-900/60"
                />
              </div>

              {hasMultiple && (
                <button
                  onClick={() => onChangeIndex((index + 1) % items.length)}
                  aria-label="Berikutnya"
                  className="absolute right-3 sm:right-5 z-20 p-2.5 rounded-full bg-slate-900/80 hover:bg-[#2563EB] border border-white/15 text-white shadow-lg transition-all active:scale-95"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Footer */}
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 sm:px-7 py-4 border-t border-white/10 bg-slate-950/70 text-xs sm:text-sm">
              <div className="text-slate-300 font-medium">
                {current.detail || current.placeholderNote || 'Dokumentasi portofolio Muhammad Hasbi Takumi'}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                {hasMultiple && (
                  <span className="text-xs font-bold tracking-wider text-slate-400">
                    {index + 1} / {items.length}
                  </span>
                )}
                {current.link && (
                  <a
                    href={current.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold no-underline transition-colors shadow-md shadow-blue-600/25"
                  >
                    {current.linkLabel || 'Verifikasi Sertifikat'}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  )
}
