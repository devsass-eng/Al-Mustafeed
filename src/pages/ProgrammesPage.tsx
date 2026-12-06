import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, BookMarked, Mic, GraduationCap, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero';

// ─── Types ───────────────────────────────────────────────────────────────────

interface Programme {
  id: number;
  icon: React.ReactNode;
  color: 'green' | 'gold';
  heading: string;
  arabicLabel: string;
  description: string;
  features: string[];
}

// ─── Data ────────────────────────────────────────────────────────────────────

const programmes: Programme[] = [
  {
    id: 1,
    icon: <BookOpen size={48} />,
    color: 'green',
    heading: 'Qur\'an Reading',
    arabicLabel: 'قراءة القرآن الكريم',
    description:
      'At AL-MUSTAFEED, students begin their journey with the foundational skill of reading the Holy Qur\'an. Our teachers guide students through the Arabic alphabet, vowels, and proper word formation, ensuring every student can read the Qur\'anic text with confidence and accuracy. This programme forms the basis for all higher-level Qur\'anic studies at our institution.',
    features: [
      'Arabic alphabet mastery',
      'Word formation and pronunciation',
      'Reading fluency',
      'Building confidence in Qur\'anic text',
    ],
  },
  {
    id: 2,
    icon: <BookMarked size={48} />,
    color: 'gold',
    heading: 'Qur\'an Memorization (Hifz)',
    arabicLabel: 'حفظ القرآن الكريم',
    description:
      'The memorization of the Holy Qur\'an is a noble and highly valued achievement in Islam. At AL-MUSTAFEED, our dedicated teachers support and guide students through the process of memorizing the Holy Qur\'an, known as Hifz. Students memorize Surahs progressively, reinforcing their retention through regular revision and recitation.',
    features: [
      'Progressive Surah memorization',
      'Regular revision sessions',
      'Teacher-guided memorization',
      'Encouraged and supported throughout',
    ],
  },
  {
    id: 3,
    icon: <Mic size={48} />,
    color: 'green',
    heading: 'Tajweed & Proper Recitation',
    arabicLabel: 'أحكام التجويد والترتيل',
    description:
      'Tajweed refers to the set of rules governing the proper pronunciation and recitation of the Holy Qur\'an. At AL-MUSTAFEED, students learn the essential rules of Tajweed, enabling them to recite the Qur\'an beautifully and accurately as it was revealed. Proper recitation is an important part of respecting and honouring the Qur\'an.',
    features: [
      'Rules of Makharij (articulation points)',
      'Characteristics of letters',
      'Rules of Madd, Ghunna and other Tajweed rules',
      'Beautiful and accurate recitation',
    ],
  },
  {
    id: 4,
    icon: <GraduationCap size={48} />,
    color: 'gold',
    heading: 'Islamic Studies',
    arabicLabel: 'الدراسات الإسلامية',
    description:
      'Beyond Qur\'anic recitation and memorization, AL-MUSTAFEED provides students with a solid foundation in Islamic knowledge. Through Islamic Studies, students learn essential Islamic teachings, the Five Pillars of Islam, Islamic history, supplications (Duas), and the values and principles that guide a Muslim\'s life.',
    features: [
      'Five Pillars of Islam',
      'Islamic supplications (Duas)',
      'Islamic history and principles',
      'Islamic values and moral character',
    ],
  },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

interface ProgrammeSectionProps {
  programme: Programme;
  index: number;
}

const ProgrammeSection: React.FC<ProgrammeSectionProps> = ({ programme, index }) => {
  const isOdd = index % 2 === 0; // 0-based: programme 1 & 3 → image left
  const isGreen = programme.color === 'green';

  const iconColorClass = isGreen ? 'text-primary' : 'text-gold';
  const badgeBg = isGreen ? 'bg-primary/10 text-primary' : 'bg-gold/10 text-gold';
  const checkColor = isGreen ? 'text-primary' : 'text-gold';
  const borderAccent = isGreen ? 'border-primary' : 'border-gold';
  const placeholderIconBg = isGreen ? 'bg-primary/10' : 'bg-gold/10';

  // ── Illustration / placeholder box ──
  const visualBlock = (
    <div className="flex items-stretch">
      <div
        className={`placeholder-box w-full min-h-[240px] sm:min-h-[300px] lg:min-h-[380px] flex flex-col items-center justify-center gap-4 sm:gap-6 rounded-2xl border-2 border-dashed ${borderAccent} bg-gray-50`}
      >
        <div className={`${placeholderIconBg} p-6 rounded-full ${iconColorClass}`}>
          {programme.icon}
        </div>
        <p className="text-sm text-gray-400 italic text-center px-6">
          Programme illustration / photograph to be added
        </p>
      </div>
    </div>
  );

  // ── Text content ──
  const textBlock = (
    <div className="flex flex-col justify-center gap-6">
      {/* Arabic label badge */}
      <span
        className={`inline-block self-start px-4 py-1 rounded-full text-sm font-semibold tracking-wide ${badgeBg}`}
        dir="rtl"
        lang="ar"
      >
        {programme.arabicLabel}
      </span>

      {/* Programme number + heading */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">
          Programme {programme.id}
        </p>
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
          {programme.heading}
        </h2>
      </div>

      {/* Description */}
      <p className="text-gray-600 leading-relaxed text-base md:text-lg">
        {programme.description}
      </p>

      {/* Feature list */}
      <ul className="space-y-3">
        {programme.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <CheckCircle2
              size={20}
              className={`${checkColor} flex-shrink-0 mt-0.5`}
            />
            <span className="text-gray-700 text-sm md:text-base">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section
      className={`section-padding ${index % 2 !== 0 ? 'bg-gray-50' : 'bg-white'}`}
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {isOdd ? (
            <>
              <div>{visualBlock}</div>
              <div>{textBlock}</div>
            </>
          ) : (
            <>
              <div>{textBlock}</div>
              <div>{visualBlock}</div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

// ─── Main Page ────────────────────────────────────────────────────────────────

const ProgrammesPage: React.FC = () => {
  return (
    <>
      {/* ── Hero ── */}
      <PageHero
        title="Our Programmes"
        subtitle="Discover the four educational programmes offered at AL-MUSTAFEED."
        breadcrumb="Education"
      />

      {/* ── Programmes Intro ── */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl text-center mx-auto">
          <h2 className="section-heading">
            Educational Programmes at AL-MUSTAFEED
          </h2>
          <p className="section-subheading">
            AL-MUSTAFEED offers four carefully structured educational programmes
            designed to build Qur'anic knowledge, improve recitation and
            strengthen Islamic understanding. Each programme is taught by
            experienced and dedicated teachers who are committed to nurturing
            every student's spiritual and academic growth.
          </p>
        </div>
      </section>

      {/* ── Programme Sections ── */}
      {programmes.map((programme, index) => (
        <ProgrammeSection
          key={programme.id}
          programme={programme}
          index={index}
        />
      ))}

      {/* ── CTA Section ── */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom text-center">
          {/* Daily fee badge */}
          <div className="inline-block bg-white/10 border border-white/20 rounded-full px-5 py-2 text-sm font-semibold text-gold mb-8 tracking-wide">
            Daily Student Fee: GH₵2
          </div>

          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready to Enrol?
          </h2>
          <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto mb-10">
            Join AL-MUSTAFEED and begin your Qur'anic education journey.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/admissions" className="btn-gold">
              Enquire About Admission
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg border-2 border-white text-white font-semibold text-sm hover:bg-white hover:text-primary transition-colors duration-200"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProgrammesPage;
