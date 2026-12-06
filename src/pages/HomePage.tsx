import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Heart,
  Mic,
  GraduationCap,
  Star,
  Book,
  Users,
  CheckCircle,
  Play,
  Volume2,
  Award,
  MapPin,
  Phone,
} from 'lucide-react';

// ─────────────────────────────────────────────
// Hero Section
// ─────────────────────────────────────────────
const HeroSection: React.FC = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* Background images – mobile vs desktop */}
    <div
      className="absolute inset-0 bg-cover bg-center hidden md:block"
      style={{ backgroundImage: "url('/images/pc hero section.jpg')" }}
    />
    <div
      className="absolute inset-0 bg-cover bg-center block md:hidden"
      style={{ backgroundImage: "url('/images/on phone hero section.jpg')" }}
    />

    {/* Dark overlay */}
    <div className="absolute inset-0 bg-black/55" />

    {/* Content */}
    <div className="relative z-10 container-custom flex flex-col items-center text-center px-4 pt-24 pb-16 sm:py-20">
      {/* Logo */}
      <img
        src="/images/logo.jpg"
        alt="AL-MUSTAFEED Logo"
        className="h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 rounded-full border-4 border-white object-cover mb-5 sm:mb-6 shadow-2xl"
      />

      {/* Institution name */}
      <p className="text-gold font-heading font-semibold tracking-widest uppercase text-xs sm:text-sm md:text-base mb-2 sm:mb-3 drop-shadow">
        AL-MUSTAFEED
      </p>

      {/* Main heading */}
      <h1 className="font-heading text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-4xl mb-4 sm:mb-6 drop-shadow-lg">
        Building Knowledge Through the{' '}
        <span className="text-gold">Light of the Qur'an.</span>
      </h1>

      {/* Sub-text */}
      <p className="text-white/90 text-sm sm:text-lg md:text-xl max-w-2xl mb-8 sm:mb-10 leading-relaxed">
        Welcome to AL-MUSTAFEED, where we nurture Qur'anic knowledge, proper
        recitation, memorization and Islamic values.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3 sm:gap-4 justify-center mb-8 sm:mb-12">
        <Link to="/programmes" className="btn-gold w-full sm:w-auto">
          Explore Our Programmes
        </Link>
        <Link
          to="/admissions"
          className="inline-flex items-center justify-center w-full sm:w-auto min-h-[44px] px-5 sm:px-6 py-3 rounded-lg font-semibold text-sm sm:text-base border-2 border-white text-white bg-transparent hover:bg-white hover:text-primary transition-colors duration-200"
        >
          Enquire About Admission
        </Link>
      </div>

      {/* Decorative Arabic text */}
      <p className="text-white/40 font-heading text-xl sm:text-2xl md:text-3xl tracking-widest select-none">
        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
      </p>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// Introduction Section
// ─────────────────────────────────────────────
const IntroductionSection: React.FC = () => (
  <section className="bg-white section-padding">
    <div className="container-custom">
      <div className="text-center mb-12">
        <h2 className="section-heading">Welcome to AL-MUSTAFEED</h2>
        <div className="w-16 h-1 bg-gold mx-auto mt-3 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
        {/* Text column */}
        <div>
          <p className="text-gray-700 text-lg leading-relaxed mb-5">
            AL-MUSTAFEED is a dedicated Qur'anic and Islamic learning institution
            located in Tamale, Sagnarigu, Ghana. Since our founding in{' '}
            <strong className="text-primary">2021</strong>, we have been committed
            to providing students with an authentic, structured and nurturing
            environment in which they can grow in their knowledge of the Holy
            Qur'an and the principles of Islam.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-5">
            We believe that every student deserves access to quality Qur'anic
            education — taught with patience, compassion and scholarly rigour. Our
            programmes cater to learners at all levels, from complete beginners to
            advanced students pursuing full Hifz (memorisation).
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Under the leadership of our founder,{' '}
            <strong className="text-primary">Sulemana Fahad</strong>, AL-MUSTAFEED
            continues to grow as a beacon of Islamic learning in the Northern
            Region of Ghana.
          </p>
        </div>

        {/* Decorative right column */}
        <div className="flex justify-center">
          <div className="bg-primary rounded-2xl p-6 sm:p-10 flex flex-col items-center text-center shadow-xl max-w-sm w-full">
            <img
              src="/images/logo.jpg"
              alt="AL-MUSTAFEED"
              className="h-24 w-24 rounded-full border-4 border-gold object-cover mb-6 shadow-lg"
            />
            <h3 className="font-heading text-white text-2xl font-bold mb-2">
              AL-MUSTAFEED
            </h3>
            <p className="text-gold font-semibold tracking-wide text-sm mb-4 uppercase">
              Qur'an Learning Institution
            </p>
            <div className="w-12 h-0.5 bg-gold mb-4" />
            <p className="text-white/80 text-sm leading-relaxed">
              "Seek knowledge from the cradle to the grave."
            </p>
            <p className="text-gold/70 text-xs mt-3 italic">— Islamic Wisdom</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// About Preview Section
// ─────────────────────────────────────────────
const keyFacts = [
  'Established in 2021',
  'Founded by Sulemana Fahad',
  '250+ Students Enrolled',
  '8 Dedicated Teachers',
  '7 Academic Levels',
];

const AboutPreviewSection: React.FC = () => (
  <section className="bg-green-50 section-padding">
    <div className="container-custom">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
        {/* Text column */}
        <div>
          <p className="text-gold font-semibold uppercase tracking-widest text-sm mb-2">
            Who We Are
          </p>
          <h2 className="section-heading text-left mb-6">
            About AL-MUSTAFEED
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            AL-MUSTAFEED was established with a singular purpose: to make
            quality Qur'anic and Islamic education accessible to all. We serve
            students across different ages and backgrounds, providing them with
            structured academic levels designed to build Qur'anic competence
            step by step. Our institution prides itself on a nurturing learning
            environment rooted in Islamic values and scholarly tradition.
          </p>

          <ul className="space-y-3 mb-8">
            {keyFacts.map((fact) => (
              <li key={fact} className="flex items-center gap-3 text-gray-800">
                <CheckCircle className="text-primary flex-shrink-0" size={20} />
                <span className="font-medium">{fact}</span>
              </li>
            ))}
          </ul>

          <Link to="/about" className="btn-primary">
            Learn More About Us
          </Link>
        </div>

        {/* Image column */}
        <div className="relative">
          <img
            src="/images/pc hero section.jpg"
            alt="AL-MUSTAFEED Institution"
            className="w-full h-60 sm:h-80 md:h-96 object-cover rounded-2xl shadow-2xl"
          />
          <div className="absolute -bottom-5 -left-5 bg-primary text-white rounded-xl px-6 py-4 shadow-xl hidden md:block">
            <p className="font-heading text-3xl font-bold text-gold">2021</p>
            <p className="text-sm text-white/80">Year Founded</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// Programmes Preview Section
// ─────────────────────────────────────────────
interface Programme {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const programmes: Programme[] = [
  {
    icon: <BookOpen size={28} />,
    title: "Qur'an Reading",
    description:
      "Teaching students the correct recitation of the Holy Qur'an with clarity and proper pronunciation from the very first letter.",
  },
  {
    icon: <Book size={28} />,
    title: "Qur'an Memorization",
    description:
      "Guiding students through the blessed journey of Hifz — committing the entire Qur'an to memory with understanding.",
  },
  {
    icon: <Mic size={28} />,
    title: 'Tajweed & Proper Recitation',
    description:
      "A dedicated programme on the rules of Tajweed, enabling students to recite the Qur'an beautifully and correctly.",
  },
  {
    icon: <GraduationCap size={28} />,
    title: 'Islamic Studies',
    description:
      'A comprehensive study of Islamic teachings, principles, history and practices to build strong moral and spiritual foundations.',
  },
];

const ProgrammesPreviewSection: React.FC = () => (
  <section className="bg-white section-padding">
    <div className="container-custom">
      <div className="text-center mb-12">
        <p className="text-gold font-semibold uppercase tracking-widest text-sm mb-2">
          What We Teach
        </p>
        <h2 className="section-heading">Our Educational Programmes</h2>
        <div className="w-16 h-1 bg-gold mx-auto mt-3 rounded-full" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-10">
        {programmes.map((prog) => (
          <div
            key={prog.title}
            className="card p-5 sm:p-6 border-t-4 border-t-gold flex flex-col gap-3 sm:gap-4 hover:shadow-xl transition-shadow duration-300"
          >
            <div className="text-primary">{prog.icon}</div>
            <h3 className="font-heading text-primary font-bold text-lg">
              {prog.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed flex-1">
              {prog.description}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Link to="/programmes" className="btn-primary">
          View All Programmes
        </Link>
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// Statistics Section
// ─────────────────────────────────────────────
interface Stat {
  value: string;
  label: string;
}

const stats: Stat[] = [
  { value: '250+', label: 'Students Enrolled' },
  { value: '8', label: 'Dedicated Teachers' },
  { value: '7', label: 'Academic Levels' },
];

const StatisticsSection: React.FC = () => (
  <section className="bg-primary section-padding">
    <div className="container-custom">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        {stats.map((stat, index) => (
          <div key={stat.label} className="flex flex-col items-center">
            <span className="font-heading text-white font-bold text-5xl md:text-6xl leading-none">
              {stat.value}
            </span>
            <div className="w-12 h-1 bg-gold my-4 rounded-full" />
            <span className="text-white/85 font-medium text-lg">{stat.label}</span>
            {index < stats.length - 1 && (
              <div className="hidden sm:block absolute" />
            )}
          </div>
        ))}
      </div>

      <p className="text-center text-white/50 text-sm mt-12 tracking-widest uppercase">
        Established 2021 · Tamale, Sagnarigu, Ghana
      </p>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// Why Choose AL-MUSTAFEED Section
// ─────────────────────────────────────────────
interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <Star size={22} />,
    title: "Quality Qur'anic Education",
    description:
      "We deliver structured, high-quality Qur'anic education following proven scholarly methodologies.",
  },
  {
    icon: <Mic size={22} />,
    title: 'Proper Recitation',
    description:
      "Students learn to recite the Qur'an with correct Tajweed rules under the guidance of experienced teachers.",
  },
  {
    icon: <Book size={22} />,
    title: "Qur'an Memorization",
    description:
      "Our Hifz programme provides dedicated support for students committed to memorising the entire Qur'an.",
  },
  {
    icon: <GraduationCap size={22} />,
    title: 'Islamic Knowledge',
    description:
      "Beyond the Qur'an, students gain a solid grounding in Islamic history, jurisprudence and practice.",
  },
  {
    icon: <Heart size={22} />,
    title: 'Good Moral Values',
    description:
      'We instil Islamic ethics and character, shaping students into responsible, compassionate individuals.',
  },
  {
    icon: <Users size={22} />,
    title: 'Qualified Teachers',
    description:
      'Our team of 8 dedicated teachers brings scholarly knowledge and genuine passion to every lesson.',
  },
];

const WhyChooseSection: React.FC = () => (
  <section className="bg-white section-padding">
    <div className="container-custom">
      <div className="text-center mb-12">
        <p className="text-gold font-semibold uppercase tracking-widest text-sm mb-2">
          Our Advantage
        </p>
        <h2 className="section-heading">Why Choose AL-MUSTAFEED?</h2>
        <div className="w-16 h-1 bg-gold mx-auto mt-3 rounded-full" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="card p-5 sm:p-6 flex gap-4 sm:gap-5 hover:shadow-xl transition-shadow duration-300 items-start"
          >
            <div className="bg-primary text-white rounded-full p-3 flex-shrink-0 mt-1">
              {feature.icon}
            </div>
            <div>
              <h3 className="font-heading text-primary font-bold text-lg mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// Achievements Preview Section
// ─────────────────────────────────────────────
interface AchievementPlaceholder {
  icon: React.ReactNode;
  label: string;
  type: string;
}

const achievementPlaceholders: AchievementPlaceholder[] = [
  {
    icon: <Play size={32} />,
    label: "Qur'an Recitation Video",
    type: 'Video Recording',
  },
  {
    icon: <Volume2 size={32} />,
    label: "Qur'an Memorization Recording",
    type: 'Audio Recording',
  },
  {
    icon: <Award size={32} />,
    label: 'Islamic Knowledge Demonstration',
    type: 'Achievement Certificate',
  },
];

const AchievementsPreviewSection: React.FC = () => (
  <section className="bg-green-50 section-padding">
    <div className="container-custom">
      <div className="text-center mb-6">
        <p className="text-gold font-semibold uppercase tracking-widest text-sm mb-2">
          Milestones
        </p>
        <h2 className="section-heading">Student Achievements</h2>
        <div className="w-16 h-1 bg-gold mx-auto mt-3 mb-6 rounded-full" />
        <p className="text-gray-600 max-w-2xl mx-auto text-base leading-relaxed">
          AL-MUSTAFEED students regularly demonstrate outstanding Qur'anic
          recitation, memorization milestones and Islamic knowledge. We are
          proud to showcase their dedication and achievements. Content will be
          updated regularly.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        {achievementPlaceholders.map((item) => (
          <div
            key={item.label}
            className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl p-5 sm:p-8 flex flex-col items-center text-center gap-4"
          >
            <div className="text-gray-400">{item.icon}</div>
            <span className="text-xs font-bold tracking-widest uppercase text-gray-400 bg-gray-200 px-3 py-1 rounded-full">
              {item.type}
            </span>
            <h4 className="font-heading font-semibold text-gray-600 text-base">
              {item.label}
            </h4>
            <p className="text-gray-400 text-xs leading-relaxed">
              Genuine student achievement content will be displayed here.
            </p>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Link to="/achievements" className="btn-primary">
          View All Achievements
        </Link>
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// Admissions Preview Section
// ─────────────────────────────────────────────
const AdmissionsPreviewSection: React.FC = () => (
  <section className="bg-white section-padding">
    <div className="container-custom">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
        {/* Text column */}
        <div>
          <p className="text-gold font-semibold uppercase tracking-widest text-sm mb-2">
            Enrol Today
          </p>
          <h2 className="section-heading text-left mb-5">
            Join AL-MUSTAFEED
          </h2>
          <p className="text-gray-700 leading-relaxed mb-5">
            We welcome students of all ages and backgrounds who wish to embark
            on or continue their Qur'anic and Islamic education journey. Whether
            you are just starting to read the Qur'an or aiming for complete
            memorisation, AL-MUSTAFEED has a programme perfectly suited for you.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Our admissions process is straightforward and our staff are always
            available to guide you through enrolling. We encourage parents and
            prospective students to reach out and schedule a visit to our
            institution.
          </p>

          {/* Fee highlight */}
          <div className="inline-flex items-center gap-3 bg-green-50 border border-green-200 rounded-lg px-5 py-3 mb-8">
            <span className="text-primary font-heading font-bold text-2xl">
              GH₵2
            </span>
            <span className="text-gray-600 text-sm leading-tight">
              Daily Student Fee
              <br />
              <span className="text-xs text-gray-400">per student per day</span>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link to="/admissions" className="btn-primary w-full sm:w-auto">
              Enquire About Admission
            </Link>
            <a
              href="tel:0548863530"
              className="btn-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2"
            >
              <Phone size={16} />
              Call: 0548863530
            </a>
          </div>
        </div>

        {/* Decorative right column */}
        <div className="flex justify-center">
          <div className="bg-primary rounded-2xl p-6 sm:p-10 w-full max-w-sm shadow-2xl text-center">
            <div className="bg-gold/20 rounded-full p-6 w-24 h-24 flex items-center justify-center mx-auto mb-6">
              <GraduationCap className="text-gold" size={40} />
            </div>
            <h3 className="font-heading text-white text-xl font-bold mb-3">
              Start Your Journey
            </h3>
            <p className="text-white/75 text-sm leading-relaxed mb-6">
              Join over 250 students already benefiting from quality Qur'anic
              education at AL-MUSTAFEED.
            </p>
            <div className="border-t border-white/20 pt-6 space-y-3 text-left">
              {[
                'Open to all ages',
                '7 structured academic levels',
                'Qualified, caring teachers',
                'Affordable daily fee',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2 text-sm text-white/80">
                  <CheckCircle size={15} className="text-gold flex-shrink-0" />
                  {point}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// Contact Preview Section
// ─────────────────────────────────────────────
const ContactPreviewSection: React.FC = () => (
  <section className="bg-primary section-padding">
    <div className="container-custom">
      <div className="text-center mb-12">
        <h2 className="font-heading text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
          Get In Touch
        </h2>
        <div className="w-16 h-1 bg-gold mx-auto rounded-full" />
        <p className="text-white/70 mt-4 max-w-xl mx-auto">
          We would love to hear from you. Reach out to us via phone or visit us
          at our location in Tamale.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto mb-10">
        {/* Phone card */}
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-7 text-center hover:bg-white/15 transition-colors duration-200">
          <div className="bg-gold/20 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <Phone className="text-gold" size={26} />
          </div>
          <h3 className="font-heading text-white font-bold text-xl mb-4">
            Phone Numbers
          </h3>
          <a
            href="tel:0548863530"
            className="block text-gold font-semibold text-lg hover:text-white transition-colors mb-1"
          >
            0548863530
          </a>
          <p className="text-white/50 text-xs mb-4">Primary Contact</p>
          <a
            href="tel:0206094019"
            className="block text-gold font-semibold text-lg hover:text-white transition-colors mb-1"
          >
            0206094019
          </a>
          <p className="text-white/50 text-xs">Alternative Contact</p>
        </div>

        {/* Location card */}
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-7 text-center hover:bg-white/15 transition-colors duration-200">
          <div className="bg-gold/20 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <MapPin className="text-gold" size={26} />
          </div>
          <h3 className="font-heading text-white font-bold text-xl mb-4">
            Our Location
          </h3>
          <p className="text-white/85 leading-relaxed text-sm">
            Behind Batco Wall,
            <br />
            Sagnarigu,
            <br />
            Tamale, Ghana
          </p>
        </div>
      </div>

      <div className="text-center">
        <Link
          to="/contact"
          className="inline-flex items-center justify-center px-6 py-3 rounded-md font-semibold border-2 border-white text-white bg-transparent hover:bg-white hover:text-primary transition-colors duration-200"
        >
          View Full Contact Info
        </Link>
      </div>
    </div>
  </section>
);

// ─────────────────────────────────────────────
// HomePage (root export)
// ─────────────────────────────────────────────
const HomePage: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <IntroductionSection />
      <AboutPreviewSection />
      <ProgrammesPreviewSection />
      <StatisticsSection />
      <WhyChooseSection />
      <AchievementsPreviewSection />
      <AdmissionsPreviewSection />
      <ContactPreviewSection />
    </div>
  );
};

export default HomePage;
