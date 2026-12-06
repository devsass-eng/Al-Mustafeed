import React from 'react';
import {
  Target,
  Eye,
  Heart,
  BookOpen,
  Shield,
  Star,
  Users,
  Award,
  User,
  Camera,
} from 'lucide-react';
import PageHero from '../components/PageHero';

// ─── Data ────────────────────────────────────────────────────────────────────

const coreValues = [
  {
    icon: Heart,
    name: 'Faith',
    description: 'Upholding Islamic teachings and principles in everything we do.',
  },
  {
    icon: BookOpen,
    name: 'Knowledge',
    description: 'Promoting continuous learning and deep understanding of the Qur\'an and Islam.',
  },
  {
    icon: Shield,
    name: 'Discipline',
    description: 'Encouraging good conduct, responsibility and consistency among all students.',
  },
  {
    icon: Star,
    name: 'Excellence',
    description: 'Striving for the highest quality in Qur\'anic education and Islamic learning.',
  },
  {
    icon: Users,
    name: 'Respect',
    description: 'Promoting mutual respect for teachers, learners and all members of the community.',
  },
  {
    icon: Award,
    name: 'Integrity',
    description: 'Practising honesty, transparency and strong moral character at all times.',
  },
];

const objectives = [
  'Teach students how to read the Holy Qur\'an correctly.',
  'Develop students\' Qur\'an memorization skills.',
  'Promote proper Qur\'anic recitation through Tajweed rules.',
  'Provide students with essential Islamic knowledge.',
  'Teach important Islamic supplications (Duas).',
  'Nurture good moral character and Islamic values among students.',
];

const studentPlaceholders = [
  { label: 'Student Group Photograph' },
  { label: 'Qur\'an Learning Session' },
  { label: 'Students Reciting' },
];

const stats = [
  { figure: '250+', label: 'Students' },
  { figure: '7', label: 'Academic Levels' },
  { figure: 'GH₵2', label: 'Daily Fee' },
];

// ─── Component ───────────────────────────────────────────────────────────────

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* ── 1. Hero ─────────────────────────────────────────────────── */}
      <PageHero
        title="About AL-MUSTAFEED"
        subtitle="Learn about our history, mission, vision, teachers, students and academic levels."
        breadcrumb="Our Story"
      />

      {/* ── 2. History & Background ─────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
            {/* Text */}
            <div>
              <h2 className="section-heading">Our History &amp; Background</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                AL-MUSTAFEED was established in <strong>2021</strong> by its founder,{' '}
                <strong>Sulemana Fahad</strong>, with the aim of providing quality Qur'anic
                education and promoting Islamic knowledge in <strong>Tamale, Sagnarigu, Ghana</strong>.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                The institution has grown to serve over <strong>250 students</strong> across{' '}
                <strong>7 academic levels</strong>, guided by <strong>8 dedicated teachers</strong>{' '}
                who are committed to delivering authentic and comprehensive Islamic education.
              </p>
              <p className="text-gray-500 italic text-sm border-l-4 border-gold pl-4">
                Additional historical content and institutional milestones will be provided by
                the institution and displayed here.
              </p>
            </div>

            {/* Image */}
            <div className="flex flex-col items-center">
              <div className="w-full rounded-xl overflow-hidden shadow-lg border border-gray-200">
                <img
                  src="/images/pc hero section.jpg"
                  alt="AL-MUSTAFEED Institution"
                  className="w-full h-56 sm:h-72 object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                    const parent = (e.currentTarget as HTMLImageElement).parentElement;
                    if (parent) {
                      parent.classList.add(
                        'placeholder-box',
                        'h-72',
                        'flex',
                        'items-center',
                        'justify-center',
                        'flex-col',
                        'gap-2'
                      );
                      parent.innerHTML =
                        '<svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg><p class="text-gray-400 text-sm">Institution Photograph</p>';
                    }
                  }}
                />
              </div>
              <p className="mt-3 text-sm text-gray-500 italic text-center">
                📸 AL-MUSTAFEED Institution — Tamale, Sagnarigu, Ghana
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Mission & Vision ─────────────────────────────────────── */}
      <section className="section-padding bg-green-50">
        <div className="container-custom">
          <h2 className="section-heading text-center mb-10">Mission &amp; Vision</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Mission */}
            <div className="bg-primary text-white rounded-2xl p-6 sm:p-8 flex flex-col gap-4 sm:gap-5 shadow-md">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="bg-white/20 rounded-full p-3 shrink-0">
                  <Target className="w-6 h-6 sm:w-7 sm:h-7 text-gold" />
                </div>
                <h3 className="text-xl sm:text-2xl font-heading font-bold">Our Mission</h3>
              </div>
              <p className="leading-relaxed text-sm sm:text-base text-green-100">
                To provide quality Qur'anic and Islamic education, nurturing individuals with
                sound Islamic knowledge, proper Qur'anic recitation, memorization and good moral
                values.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white border-2 border-primary rounded-2xl p-6 sm:p-8 flex flex-col gap-4 sm:gap-5 shadow-md">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="bg-green-50 rounded-full p-3 shrink-0">
                  <Eye className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
                </div>
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-primary">Our Vision</h3>
              </div>
              <p className="leading-relaxed text-sm sm:text-base text-gray-700">
                To become a leading institution for Qur'anic and Islamic education, producing
                individuals who are knowledgeable in Islam, proficient in Qur'anic recitation
                and guided by Islamic values.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Core Values ──────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="section-heading text-center">Our Core Values</h2>
          <p className="section-subheading text-center mx-auto max-w-2xl mb-12">
            These six pillars form the foundation of everything we do at AL-MUSTAFEED.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map(({ icon: Icon, name, description }) => (
              <div key={name} className="card flex flex-col items-start gap-4 p-6">
                <div className="bg-gold/10 rounded-full p-3">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-lg font-heading font-bold text-primary">{name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Institutional Objectives ─────────────────────────────── */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-gold text-center mb-4">
            Our Objectives
          </h2>
          <p className="text-green-200 text-center max-w-2xl mx-auto mb-12">
            AL-MUSTAFEED is guided by six clear and purposeful institutional objectives.
          </p>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-5xl mx-auto">
            {objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-3.5 sm:gap-5">
                <span className="text-3xl sm:text-5xl font-heading font-extrabold text-gold leading-none shrink-0">
                  {idx + 1}
                </span>
                <p className="text-green-100 text-sm sm:text-base leading-relaxed pt-1 sm:pt-2">{obj}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── 6. Our Teachers ─────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="section-heading text-center">Our Teachers</h2>
          <p className="section-subheading text-center mx-auto max-w-2xl mb-12">
            AL-MUSTAFEED is guided by eight dedicated and qualified teachers committed to
            providing quality Qur'anic and Islamic education.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: 8 }, (_, i) => i + 1).map((num) => (
              <div
                key={num}
                className="border-2 border-dashed border-gray-200 rounded-xl p-5 flex flex-col items-center gap-3 text-center hover:border-gold transition-colors duration-200"
              >
                {/* Circular photo placeholder */}
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center border-2 border-gray-200">
                  <User className="w-9 h-9 text-gray-400" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-primary text-base">
                    Teacher {num}
                  </p>
                  <p className="text-gray-400 text-sm mt-1">Position: [Position Placeholder]</p>
                </div>
                <span className="text-xs text-gray-400 italic mt-1">📸 Photograph to be added</span>
              </div>
            ))}
          </div>

          {/* Section note */}
          <p className="mt-8 text-center text-sm text-gray-500 bg-green-50 border border-green-100 rounded-lg py-3 px-5 max-w-2xl mx-auto">
            ℹ️ Teacher names, photographs and designations will be updated when provided by the
            institution.
          </p>
        </div>
      </section>

      {/* ── 7. Our Students ─────────────────────────────────────────── */}
      <section className="section-padding bg-green-50">
        <div className="container-custom">
          <h2 className="section-heading text-center">Our Students</h2>
          <p className="section-subheading text-center mx-auto max-w-2xl mb-10">
            The institution currently serves an estimated <strong>250 students</strong> across{' '}
            <strong>7 academic levels</strong>. Our students are dedicated, motivated and
            committed to mastering Qur'anic recitation, memorization and Islamic knowledge.
          </p>

          {/* Photo placeholders */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {studentPlaceholders.map(({ label }) => (
              <div
                key={label}
                className="border-2 border-dashed border-gray-300 rounded-xl bg-white flex flex-col items-center justify-center gap-3 py-14 px-6 text-center"
              >
                <Camera className="w-10 h-10 text-gray-300" />
                <p className="font-semibold text-gray-500">{label}</p>
                <p className="text-xs text-gray-400 italic">
                  Genuine institutional photographs will be displayed here.
                </p>
              </div>
            ))}
          </div>

          {/* Stats bar */}
          <div className="bg-primary rounded-2xl grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/20">
            {stats.map(({ figure, label }) => (
              <div key={label} className="flex flex-col items-center py-8 px-4 text-center">
                <span className="text-4xl font-heading font-extrabold text-gold">{figure}</span>
                <span className="text-green-100 mt-1 text-sm font-medium tracking-wide uppercase">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. Academic Levels ──────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="section-heading text-center">Academic Levels</h2>
          <p className="section-subheading text-center mx-auto max-w-2xl mb-12">
            AL-MUSTAFEED offers seven progressive academic levels, guiding students from
            foundational reading to advanced Qur'anic knowledge.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {Array.from({ length: 7 }, (_, i) => i + 1).map((level) => (
              <div
                key={level}
                className="card border-l-4 border-gold flex flex-col gap-3 p-5 hover:shadow-md transition-shadow duration-200"
              >
                <span className="text-4xl sm:text-5xl font-heading font-extrabold text-gold leading-none">
                  {level}
                </span>
                <h3 className="font-heading font-bold text-primary text-lg">Level {level}</h3>
                <p className="text-gray-400 text-sm italic leading-relaxed">
                  [Curriculum description will be provided by the institution]
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-gray-500 bg-amber-50 border border-amber-100 rounded-lg py-3 px-5 max-w-2xl mx-auto">
            📋 Detailed curriculum descriptions for each academic level will be provided by the
            institution.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
