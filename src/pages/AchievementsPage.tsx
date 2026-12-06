import React, { useState, useEffect } from 'react';
import {
  Book,
  BookMarked,
  Mic,
  GraduationCap,
  Heart,
  Play,
  Volume2,
  FileText,
  ChevronRight,
} from 'lucide-react';
import PageHero from '../components/PageHero';

// ─── Types ───────────────────────────────────────────────────────────────────

type MediaType = 'video' | 'audio' | 'text';

interface PlaceholderCard {
  id: number;
  type: MediaType;
  title: string;
  surah?: string;
  level?: string;
  tajweedRule?: string;
  dua?: string;
  duration?: string;
  studentName?: string;
  note: string;
}

interface SectionTab {
  label: string;
  href: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const sectionTabs: SectionTab[] = [
  { label: "Qur'an Recitation", href: '#quran-recitation' },
  { label: "Qur'an Memorization", href: '#quran-memorization' },
  { label: 'Tajweed Skills', href: '#tajweed-skills' },
  { label: 'Islamic Knowledge', href: '#islamic-knowledge' },
  { label: 'Duas & Supplications', href: '#duas-supplications' },
];

const recitationCards: PlaceholderCard[] = [
  {
    id: 1,
    type: 'video',
    title: 'Recitation Placeholder 1',
    surah: '[To be provided]',
    level: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
  {
    id: 2,
    type: 'video',
    title: 'Recitation Placeholder 2',
    surah: '[To be provided]',
    level: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
  {
    id: 3,
    type: 'video',
    title: 'Recitation Placeholder 3',
    surah: '[To be provided]',
    level: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
  {
    id: 4,
    type: 'video',
    title: 'Recitation Placeholder 4',
    surah: '[To be provided]',
    level: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
];

const memorizationCards: PlaceholderCard[] = [
  {
    id: 1,
    type: 'video',
    title: 'Hifz Demonstration Placeholder 1',
    surah: '[To be provided]',
    level: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
  {
    id: 2,
    type: 'video',
    title: 'Hifz Demonstration Placeholder 2',
    surah: '[To be provided]',
    level: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
  {
    id: 3,
    type: 'audio',
    title: 'Audio Recording Placeholder 1',
    surah: '[To be provided]',
    duration: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
  {
    id: 4,
    type: 'audio',
    title: 'Audio Recording Placeholder 2',
    surah: '[To be provided]',
    duration: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
];

const tajweedCards: PlaceholderCard[] = [
  {
    id: 1,
    type: 'video',
    title: 'Tajweed Demonstration 1',
    tajweedRule: '[To be provided]',
    level: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
  {
    id: 2,
    type: 'video',
    title: 'Tajweed Demonstration 2',
    tajweedRule: '[To be provided]',
    level: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
  {
    id: 3,
    type: 'video',
    title: 'Tajweed Demonstration 3',
    tajweedRule: '[To be provided]',
    level: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
  {
    id: 4,
    type: 'video',
    title: 'Tajweed Demonstration 4',
    tajweedRule: '[To be provided]',
    level: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
];

const islamicKnowledgeCards: PlaceholderCard[] = [
  {
    id: 1,
    type: 'video',
    title: 'Islamic Knowledge Demonstration',
    level: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
  {
    id: 2,
    type: 'text',
    title: 'Written Demonstration / Presentation Placeholder',
    level: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
  {
    id: 3,
    type: 'video',
    title: 'Islamic Q&A Session Placeholder',
    level: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
];

const duasCards: PlaceholderCard[] = [
  {
    id: 1,
    type: 'video',
    title: 'Dua Recitation Placeholder 1',
    dua: '[Name to be provided]',
    duration: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
  {
    id: 2,
    type: 'audio',
    title: 'Dua Recording Placeholder 2',
    dua: '[Name to be provided]',
    duration: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
  {
    id: 3,
    type: 'video',
    title: 'Dua Recitation Placeholder 3',
    dua: '[Name to be provided]',
    duration: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
  {
    id: 4,
    type: 'audio',
    title: 'Dua Recording Placeholder 4',
    dua: '[Name to be provided]',
    duration: '[To be provided]',
    studentName: '[Student name optional]',
    note: 'Genuine AL-MUSTAFEED student content will be displayed here.',
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

/** Video placeholder card */
const VideoPlaceholderCard: React.FC<{ card: PlaceholderCard }> = ({ card }) => (
  <div className="card overflow-hidden flex flex-col">
    {/* Aspect-video placeholder */}
    <div className="relative aspect-video bg-gray-800 flex items-center justify-center border-2 border-dashed border-[#c9a84c] rounded-t-lg">
      <div className="flex flex-col items-center gap-2 text-gray-400">
        <div className="w-14 h-14 rounded-full border-2 border-[#c9a84c] flex items-center justify-center">
          <Play className="w-7 h-7 text-[#c9a84c] ml-1" />
        </div>
        <span className="text-xs text-gray-500 font-sans">Video placeholder</span>
      </div>
      {/* Disabled overlay badge */}
      <span className="absolute top-2 right-2 bg-gray-700 text-gray-300 text-[10px] font-sans px-2 py-0.5 rounded-full border border-gray-600">
        🎥 Pending content
      </span>
    </div>

    {/* Card body */}
    <div className="p-4 flex flex-col flex-1 gap-2 bg-white">
      <h4 className="font-heading text-base font-semibold text-gray-800">{card.title}</h4>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-sans text-gray-500">
        {card.surah && (
          <span>
            <span className="font-semibold text-gray-600">Surah:</span> {card.surah}
          </span>
        )}
        {card.tajweedRule && (
          <span>
            <span className="font-semibold text-gray-600">Tajweed Rule:</span> {card.tajweedRule}
          </span>
        )}
        {card.dua && (
          <span>
            <span className="font-semibold text-gray-600">Dua:</span> {card.dua}
          </span>
        )}
        {card.duration && (
          <span>
            <span className="font-semibold text-gray-600">Duration:</span> {card.duration}
          </span>
        )}
        {card.level && (
          <span>
            <span className="font-semibold text-gray-600">Level:</span> {card.level}
          </span>
        )}
        {card.studentName && (
          <span>
            <span className="font-semibold text-gray-600">Student:</span> {card.studentName}
          </span>
        )}
      </div>

      <p className="text-xs font-sans text-amber-700 italic mt-auto pt-2 border-t border-gray-100">
        🎥 {card.note}
      </p>

      <button
        disabled
        className="mt-2 w-full py-1.5 text-xs font-sans font-medium bg-gray-100 text-gray-400 rounded cursor-not-allowed border border-gray-200"
        aria-disabled="true"
      >
        Play disabled — content not yet uploaded
      </button>
    </div>
  </div>
);

/** Audio placeholder card */
const AudioPlaceholderCard: React.FC<{ card: PlaceholderCard }> = ({ card }) => (
  <div className="card overflow-hidden flex flex-col">
    {/* Waveform-style placeholder */}
    <div className="relative bg-gray-100 border-2 border-dashed border-[#c9a84c] rounded-t-lg p-5 flex flex-col items-center justify-center gap-3">
      <Volume2 className="w-10 h-10 text-[#c9a84c]" />
      {/* Fake waveform bars */}
      <div className="flex items-end gap-0.5 h-8">
        {[3, 6, 9, 5, 12, 7, 4, 10, 8, 5, 11, 6, 3, 8, 10, 4, 7, 9, 5, 6].map((h, i) => (
          <div
            key={i}
            className="w-1.5 bg-gray-300 rounded-sm"
            style={{ height: `${h * 2}px` }}
          />
        ))}
      </div>
      <span className="text-[10px] text-gray-500 font-sans">Audio waveform placeholder</span>
      {/* Badge */}
      <span className="absolute top-2 right-2 bg-gray-200 text-gray-500 text-[10px] font-sans px-2 py-0.5 rounded-full border border-gray-300">
        🎵 Pending content
      </span>
    </div>

    {/* Card body */}
    <div className="p-4 flex flex-col flex-1 gap-2 bg-white">
      <h4 className="font-heading text-base font-semibold text-gray-800">{card.title}</h4>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-sans text-gray-500">
        {card.surah && (
          <span>
            <span className="font-semibold text-gray-600">Surah:</span> {card.surah}
          </span>
        )}
        {card.dua && (
          <span>
            <span className="font-semibold text-gray-600">Dua:</span> {card.dua}
          </span>
        )}
        {card.duration && (
          <span>
            <span className="font-semibold text-gray-600">Duration:</span> {card.duration}
          </span>
        )}
        {card.level && (
          <span>
            <span className="font-semibold text-gray-600">Level:</span> {card.level}
          </span>
        )}
        {card.studentName && (
          <span>
            <span className="font-semibold text-gray-600">Student:</span> {card.studentName}
          </span>
        )}
      </div>

      <p className="text-xs font-sans text-amber-700 italic mt-auto pt-2 border-t border-gray-100">
        🎵 {card.note}
      </p>

      <button
        disabled
        className="mt-2 w-full py-1.5 text-xs font-sans font-medium bg-gray-100 text-gray-400 rounded cursor-not-allowed border border-gray-200"
        aria-disabled="true"
      >
        Play disabled — content not yet uploaded
      </button>
    </div>
  </div>
);

/** Text/document placeholder card */
const TextPlaceholderCard: React.FC<{ card: PlaceholderCard }> = ({ card }) => (
  <div className="card overflow-hidden flex flex-col">
    {/* Document icon area */}
    <div className="relative bg-gray-50 border-2 border-dashed border-[#c9a84c] rounded-t-lg p-8 flex flex-col items-center justify-center gap-3">
      <div className="w-16 h-16 rounded-lg bg-white border border-gray-200 shadow-sm flex items-center justify-center">
        <FileText className="w-8 h-8 text-[#c9a84c]" />
      </div>
      <span className="text-xs text-gray-500 font-sans text-center">
        Document / Presentation placeholder
      </span>
      <span className="absolute top-2 right-2 bg-gray-200 text-gray-500 text-[10px] font-sans px-2 py-0.5 rounded-full border border-gray-300">
        📄 Pending content
      </span>
    </div>

    {/* Card body */}
    <div className="p-4 flex flex-col flex-1 gap-2 bg-white">
      <h4 className="font-heading text-base font-semibold text-gray-800">{card.title}</h4>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-sans text-gray-500">
        {card.level && (
          <span>
            <span className="font-semibold text-gray-600">Level:</span> {card.level}
          </span>
        )}
        {card.studentName && (
          <span>
            <span className="font-semibold text-gray-600">Student:</span> {card.studentName}
          </span>
        )}
      </div>

      <p className="text-xs font-sans text-amber-700 italic mt-auto pt-2 border-t border-gray-100">
        📄 {card.note}
      </p>
    </div>
  </div>
);

/** Renders the correct placeholder card based on media type */
const MediaCard: React.FC<{ card: PlaceholderCard }> = ({ card }) => {
  switch (card.type) {
    case 'video':
      return <VideoPlaceholderCard card={card} />;
    case 'audio':
      return <AudioPlaceholderCard card={card} />;
    case 'text':
      return <TextPlaceholderCard card={card} />;
    default:
      return null;
  }
};

// ─── Main Page Component ──────────────────────────────────────────────────────

const AchievementsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('#quran-recitation');

  // Update active tab based on scroll position
  useEffect(() => {
    const sectionIds = sectionTabs.map((t) => t.href.replace('#', ''));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveTab(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleTabClick = (href: string) => {
    setActiveTab(href);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <PageHero
        title="Student Achievements"
        subtitle="Showcasing the Qur'anic knowledge, recitation skills and Islamic learning of AL-MUSTAFEED students."
        breadcrumb="Achievements"
      />

      {/* ── Important Notice ─────────────────────────────────────────────── */}
      <section className="bg-amber-50 border-b border-amber-200">
        <div className="container-custom py-6">
          <div className="bg-amber-100 border border-amber-300 rounded-xl p-5 flex gap-4 items-start shadow-sm">
            <span className="text-2xl flex-shrink-0 mt-0.5" aria-hidden="true">⚠️</span>
            <p className="font-sans text-sm text-amber-800 leading-relaxed">
              <strong className="font-semibold">Important Notice:</strong>{' '}
              This page will display genuine student achievement content — videos, audio recordings
              and photographs — provided by AL-MUSTAFEED. All content shown below are placeholder
              layouts. Actual student recordings and demonstrations will be added when provided.
              Appropriate parental/guardian consent will be obtained before publishing identifiable
              recordings of minors.
            </p>
          </div>
        </div>
      </section>

      {/* ── Sticky Anchor Navigation ──────────────────────────────────────── */}
      <div className="sticky top-16 md:top-20 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="container-custom">
          <nav
            aria-label="Achievements sections"
            className="flex gap-2 overflow-x-auto py-3 scrollbar-hide"
          >
            {sectionTabs.map((tab) => {
              const isActive = activeTab === tab.href;
              return (
                <button
                  key={tab.href}
                  onClick={() => handleTabClick(tab.href)}
                  className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-sans font-medium transition-all duration-200 border ${
                    isActive
                      ? 'bg-[#c9a84c] text-white border-[#c9a84c] shadow-md'
                      : 'bg-white text-gray-600 border-gray-200 hover:bg-[#c9a84c]/10 hover:text-[#c9a84c] hover:border-[#c9a84c]'
                  }`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {isActive && <ChevronRight className="w-3.5 h-3.5" />}
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 1 — QUR'AN RECITATION
      ════════════════════════════════════════════════════════════════════ */}
      <section id="quran-recitation" className="section-padding bg-white scroll-mt-32 md:scroll-mt-36">
        <div className="container-custom">
          {/* Heading */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-[#1a5c2e]/10 flex items-center justify-center flex-shrink-0">
              <Book className="w-5 h-5 text-[#1a5c2e]" />
            </div>
            <h2 className="section-heading mb-0">Qur'an Recitation</h2>
          </div>

          <p className="section-subheading mb-10">
            Student recitations of the Holy Qur'an — demonstrating the reading skills and fluency
            acquired through their studies at AL-MUSTAFEED.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {recitationCards.map((card) => (
              <MediaCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 2 — QUR'AN MEMORIZATION (HIFZ)
      ════════════════════════════════════════════════════════════════════ */}
      <section id="quran-memorization" className="section-padding bg-green-50 scroll-mt-32 md:scroll-mt-36">
        <div className="container-custom">
          {/* Heading */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-[#1a5c2e]/10 flex items-center justify-center flex-shrink-0">
              <BookMarked className="w-5 h-5 text-[#1a5c2e]" />
            </div>
            <h2 className="section-heading mb-0">Qur'an Memorization (Hifz)</h2>
          </div>

          <p className="section-subheading mb-10">
            Students demonstrating their memorization of the Holy Qur'an — the result of
            dedication, practice and guidance from AL-MUSTAFEED teachers.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {memorizationCards.map((card) => (
              <MediaCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 3 — TAJWEED SKILLS
      ════════════════════════════════════════════════════════════════════ */}
      <section id="tajweed-skills" className="section-padding bg-white scroll-mt-32 md:scroll-mt-36">
        <div className="container-custom">
          {/* Heading */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-[#1a5c2e]/10 flex items-center justify-center flex-shrink-0">
              <Mic className="w-5 h-5 text-[#1a5c2e]" />
            </div>
            <h2 className="section-heading mb-0">Tajweed Skills</h2>
          </div>

          <p className="section-subheading mb-10">
            Demonstrations of Tajweed rules — students applying proper pronunciation and recitation
            techniques learned at AL-MUSTAFEED.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {tajweedCards.map((card) => (
              <MediaCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 4 — ISLAMIC KNOWLEDGE
      ════════════════════════════════════════════════════════════════════ */}
      <section id="islamic-knowledge" className="section-padding bg-green-50 scroll-mt-32 md:scroll-mt-36">
        <div className="container-custom">
          {/* Heading */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-[#1a5c2e]/10 flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-5 h-5 text-[#1a5c2e]" />
            </div>
            <h2 className="section-heading mb-0">Islamic Knowledge</h2>
          </div>

          <p className="section-subheading mb-10">
            Students demonstrating their understanding of Islamic teachings, principles and
            practices.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {islamicKnowledgeCards.map((card) => (
              <MediaCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 5 — DUAS & SUPPLICATIONS
      ════════════════════════════════════════════════════════════════════ */}
      <section id="duas-supplications" className="section-padding bg-white scroll-mt-32 md:scroll-mt-36">
        <div className="container-custom">
          {/* Heading */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-[#1a5c2e]/10 flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 text-[#1a5c2e]" />
            </div>
            <h2 className="section-heading mb-0">Duas & Supplications</h2>
          </div>

          <p className="section-subheading mb-10">
            Students reciting important Islamic supplications — demonstrating the Duas they have
            learned at AL-MUSTAFEED.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {duasCards.map((card) => (
              <MediaCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom Notice ─────────────────────────────────────────────────── */}
      <section className="bg-[#1a5c2e]/5 border-t border-[#1a5c2e]/20">
        <div className="container-custom py-8">
          <div className="bg-[#1a5c2e]/10 border border-[#1a5c2e]/30 rounded-xl p-6 flex gap-4 items-start shadow-sm max-w-3xl mx-auto">
            <span className="text-2xl flex-shrink-0 mt-0.5" aria-hidden="true">🎓</span>
            <div>
              <p className="font-sans text-sm text-[#1a5c2e] leading-relaxed">
                <strong className="font-semibold">Regularly Updated:</strong>{' '}
                This achievements page will be regularly updated with new student content as
                AL-MUSTAFEED continues to grow. If you would like to contribute content, please
                contact us at{' '}
                <a
                  href="tel:0548863530"
                  className="font-semibold underline underline-offset-2 hover:text-[#c9a84c] transition-colors"
                >
                  0548863530
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AchievementsPage;
