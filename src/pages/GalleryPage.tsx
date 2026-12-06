import React, { useState, useEffect, useCallback } from 'react'
import { Camera, X, ChevronLeft, ChevronRight, Phone, Image as ImageIcon } from 'lucide-react'
import PageHero from '../components/PageHero'

// ─── Types ───────────────────────────────────────────────────────────────────

interface GalleryItem {
  id: number
  category: string
  label: string
  description: string
}

// ─── Data ────────────────────────────────────────────────────────────────────

const CATEGORIES = [
  'All',
  'Qur\'an Learning Sessions',
  'Students Learning & Reciting',
  'Teachers & Instructors',
  'Institutional Environment',
  'Qur\'an Memorization Sessions',
]

const GALLERY_ITEMS: GalleryItem[] = [
  // Qur'an Learning Sessions (4)
  {
    id: 1,
    category: "Qur'an Learning Sessions",
    label: "Morning Qur'an Session",
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 2,
    category: "Qur'an Learning Sessions",
    label: "Group Recitation Circle",
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 3,
    category: "Qur'an Learning Sessions",
    label: "Tajweed Practice Class",
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 4,
    category: "Qur'an Learning Sessions",
    label: "Evening Qur'an Lesson",
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },

  // Students Learning & Reciting (4)
  {
    id: 5,
    category: 'Students Learning & Reciting',
    label: 'Students in Study',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 6,
    category: 'Students Learning & Reciting',
    label: 'Individual Recitation',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 7,
    category: 'Students Learning & Reciting',
    label: 'Paired Study Session',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 8,
    category: 'Students Learning & Reciting',
    label: 'Class Recitation',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },

  // Teachers & Instructors (4)
  {
    id: 9,
    category: 'Teachers & Instructors',
    label: 'Head Instructor',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 10,
    category: 'Teachers & Instructors',
    label: 'Teaching Staff',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 11,
    category: 'Teachers & Instructors',
    label: 'Instructor-Led Session',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 12,
    category: 'Teachers & Instructors',
    label: 'Faculty Assembly',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },

  // Institutional Environment (4)
  {
    id: 13,
    category: 'Institutional Environment',
    label: 'Institution Exterior',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 14,
    category: 'Institutional Environment',
    label: 'Main Classroom',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 15,
    category: 'Institutional Environment',
    label: 'Library & Study Area',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 16,
    category: 'Institutional Environment',
    label: 'Prayer Hall',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },

  // Qur'an Memorization Sessions (4)
  {
    id: 17,
    category: "Qur'an Memorization Sessions",
    label: 'Hifz Class in Progress',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 18,
    category: "Qur'an Memorization Sessions",
    label: 'Memorization Review',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 19,
    category: "Qur'an Memorization Sessions",
    label: 'Hifz Graduation Ceremony',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
  {
    id: 20,
    category: "Qur'an Memorization Sessions",
    label: 'Advanced Memorization Group',
    description: "Photograph to be replaced with genuine AL-MUSTAFEED content.",
  },
]

// ─── Lightbox Component ───────────────────────────────────────────────────────

interface LightboxProps {
  items: GalleryItem[]
  currentIndex: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

const Lightbox: React.FC<LightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}) => {
  const item = items[currentIndex]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery lightbox – ${item.label}`}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors"
        aria-label="Close lightbox"
      >
        <X size={28} />
      </button>

      {/* Prev button */}
      <button
        onClick={onPrev}
        className="absolute left-2 sm:left-6 z-10 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors disabled:opacity-30"
        aria-label="Previous image"
        disabled={currentIndex === 0}
      >
        <ChevronLeft size={26} className="sm:w-8 sm:h-8" />
      </button>

      {/* Main content */}
      <div className="flex flex-col items-center w-full max-w-3xl mx-10 sm:mx-20 px-2 sm:px-4">
        {/* Placeholder preview */}
        <div className="w-full aspect-[4/3] bg-gray-800 border-2 border-dashed border-gray-500 rounded-xl flex flex-col items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-5 p-4">
          <Camera size={48} className="text-gray-500 sm:w-[72px] sm:h-[72px]" />
          <span className="text-gray-300 font-heading text-base sm:text-xl text-center px-2">{item.label}</span>
          <span className="text-gray-400 text-xs sm:text-sm text-center px-2 sm:px-6">{item.description}</span>
        </div>

        {/* Meta */}
        <div className="text-center">
          <span className="inline-block bg-primary/70 text-white text-xs font-semibold uppercase tracking-widest rounded-full px-3 py-1 mb-2">
            {item.category}
          </span>
          <p className="text-white font-heading text-base sm:text-lg">{item.label}</p>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            {currentIndex + 1} / {items.length}
          </p>
        </div>
      </div>

      {/* Next button */}
      <button
        onClick={onNext}
        className="absolute right-2 sm:right-6 z-10 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors disabled:opacity-30"
        aria-label="Next image"
        disabled={currentIndex === items.length - 1}
      >
        <ChevronRight size={26} className="sm:w-8 sm:h-8" />
      </button>
    </div>
  )
}

// ─── GalleryPage ─────────────────────────────────────────────────────────────

const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [featuredImageError, setFeaturedImageError] = useState<boolean>(false)

  // Filtered items (only placeholder items, not featured)
  const filteredItems: GalleryItem[] = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory)

  // ── Lightbox handlers ────────────────────────────────────────────────────

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index)
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
  }, [])

  const goToPrev = useCallback(() => {
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev))
  }, [])

  const goToNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null && prev < filteredItems.length - 1 ? prev + 1 : prev
    )
  }, [filteredItems.length])

  // ── Keyboard listener ────────────────────────────────────────────────────

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') goToPrev()
      if (e.key === 'ArrowRight') goToNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxIndex, closeLightbox, goToPrev, goToNext])

  // ── Lock body scroll when lightbox open ─────────────────────────────────

  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [lightboxIndex])

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        title="Gallery"
        subtitle="Photographs showcasing AL-MUSTAFEED's learning environment, teachers and students."
        breadcrumb="Gallery"
      />

      {/* ── Main content ── */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">

          {/* ── Section heading ── */}
          <div className="text-center mb-10">
            <h2 className="section-heading">Our Gallery</h2>
            <p className="section-subheading">
              A visual journey through AL-MUSTAFEED Qur'an Learning Institution
            </p>
          </div>

          {/* ── Category filter bar ── */}
          <div className="relative mb-8">
            <div
              className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent"
              role="tablist"
              aria-label="Gallery categories"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`
                      flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap
                      transition-colors duration-200 focus:outline-none focus-visible:ring-2
                      focus-visible:ring-primary focus-visible:ring-offset-2
                      ${isActive
                        ? 'bg-primary text-white shadow-md'
                        : 'bg-white text-gray-700 border border-gray-200 hover:bg-green-50 hover:border-green-200'
                      }
                    `}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
            {/* Fade-out gradient on right to hint at scroll */}
            <div className="pointer-events-none absolute top-0 right-0 h-full w-10 bg-gradient-to-l from-gray-50 to-transparent" />
          </div>

          {/* ── Gallery notice ── */}
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 px-5 py-4 text-amber-800">
            <span className="text-xl leading-tight select-none" aria-hidden="true">ℹ️</span>
            <p className="text-sm leading-relaxed">
              <span className="font-semibold">Notice:</span> Genuine photographs of AL-MUSTAFEED
              will be displayed in this gallery. Placeholder images are shown below until the
              actual institutional photographs are provided.
            </p>
          </div>

          {/* ── Featured photograph (real institution photo) ── */}
          {(activeCategory === 'All' || activeCategory === 'Institutional Environment') && (
            <div className="mb-8">
              <h3 className="text-primary font-heading text-lg font-semibold mb-3 flex items-center gap-2">
                <ImageIcon size={20} className="text-gold" />
                Featured Photograph
              </h3>
              <div className="relative w-full overflow-hidden rounded-2xl shadow-lg border border-gray-200 bg-gray-100 group">
                {!featuredImageError ? (
                  <>
                    <img
                      src="/images/pc hero section.jpg"
                      alt="AL-MUSTAFEED Institution – Tamale, Ghana"
                      className="w-full object-cover max-h-[480px] transition-transform duration-500 group-hover:scale-105"
                      onError={() => setFeaturedImageError(true)}
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-5">
                        <p className="text-white font-heading text-xl font-semibold">
                          AL-MUSTAFEED Institution – Tamale, Ghana
                        </p>
                        <p className="text-green-100 text-sm mt-1">
                          Qur'an Learning Institution • Featured Photograph
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  /* Fallback if image fails to load */
                  <div className="w-full aspect-[16/6] flex flex-col items-center justify-center gap-3 bg-gray-100 border-2 border-dashed border-gray-300 rounded-2xl">
                    <Camera size={56} className="text-gray-400" />
                    <p className="font-heading text-gray-600 text-lg">AL-MUSTAFEED Institution – Tamale, Ghana</p>
                    <p className="text-gray-400 text-sm">Featured photograph — image not found at <code>/images/pc hero section.jpg</code></p>
                  </div>
                )}
                {/* Always-visible caption bar */}
                {!featuredImageError && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-10 pointer-events-none">
                    <p className="text-white font-heading text-base font-semibold group-hover:opacity-0 transition-opacity duration-300">
                      AL-MUSTAFEED Institution – Tamale, Ghana
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── Gallery grid ── */}
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {filteredItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => openLightbox(index)}
                  className="
                    group relative aspect-square bg-white border-2 border-dashed border-gray-300
                    rounded-xl overflow-hidden flex flex-col items-center justify-center gap-2
                    text-center px-3 hover:border-primary transition-all duration-300
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
                    shadow-sm hover:shadow-md
                  "
                  aria-label={`Open lightbox: ${item.label}`}
                >
                  {/* Default state */}
                  <Camera
                    size={36}
                    className="text-gray-300 group-hover:text-primary/40 transition-colors duration-300"
                  />
                  <span className="text-xs font-bold uppercase tracking-wider text-primary/50 group-hover:text-primary transition-colors duration-300 leading-tight">
                    {item.category}
                  </span>
                  <span className="text-xs text-gray-500 leading-snug line-clamp-2">
                    {item.description}
                  </span>

                  {/* Hover overlay */}
                  <div className="
                    absolute inset-0 bg-primary opacity-0 group-hover:opacity-90
                    transition-opacity duration-300 flex flex-col items-center justify-center gap-2 px-3
                  ">
                    <Camera size={32} className="text-white/70" />
                    <span className="text-white font-heading font-semibold text-sm leading-tight">
                      {item.label}
                    </span>
                    <span className="text-green-100 text-xs leading-snug">
                      Click to view
                    </span>
                  </div>

                  {/* Item number badge */}
                  <span className="
                    absolute top-2 left-2 bg-gray-100 text-gray-400 text-[10px]
                    font-bold rounded-full w-5 h-5 flex items-center justify-center
                    group-hover:bg-white/20 group-hover:text-white transition-all duration-300
                  ">
                    {item.id}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <Camera size={48} className="mb-4 text-gray-300" />
              <p className="font-heading text-lg">No photographs in this category yet.</p>
              <p className="text-sm mt-1">Select a different category to browse.</p>
            </div>
          )}

          {/* ── Add Photos CTA ── */}
          <div className="mt-16 rounded-2xl bg-primary/5 border border-primary/20 px-6 py-8 text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
              <Phone size={26} className="text-primary" />
            </div>
            <h3 className="font-heading text-primary text-xl font-bold mb-2">
              Have Photographs to Add?
            </h3>
            <p className="text-gray-600 text-sm max-w-xl mx-auto leading-relaxed mb-4">
              Contact us at{' '}
              <a
                href="tel:0548863530"
                className="font-semibold text-primary hover:underline"
              >
                0548863530
              </a>{' '}
              to contribute genuine institutional photographs to our gallery. We welcome photos
              of learning sessions, events, and campus life at AL-MUSTAFEED.
            </p>
            <a
              href="tel:0548863530"
              className="
                inline-flex items-center gap-2 bg-primary text-white font-semibold
                px-6 py-3 rounded-full hover:bg-primary/90 transition-colors duration-200
                text-sm shadow-md hover:shadow-lg
              "
            >
              <Phone size={16} />
              Call 0548863530
            </a>
          </div>

        </div>
      </section>

      {/* ── Lightbox ── */}
      {lightboxIndex !== null && (
        <Lightbox
          items={filteredItems}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={goToPrev}
          onNext={goToNext}
        />
      )}
    </>
  )
}

export default GalleryPage
