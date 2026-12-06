import { useState } from 'react';
import {
  CheckCircle,
  Phone,
  MapPin,
  MessageCircle,
  Loader2,
  AlertTriangle,
  BookOpen,
  Landmark,
  User,
  Users,
  Hash,
} from 'lucide-react';
import PageHero from '../components/PageHero';

// ─── Types ───────────────────────────────────────────────────────────────────

interface FormData {
  studentName: string;
  studentAge: string;
  guardianName: string;
  phoneNumber: string;
}

type FormState = 'idle' | 'submitting' | 'success' | 'error';

interface FormErrors {
  studentName?: string;
  studentAge?: string;
  phoneNumber?: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const INITIAL_FORM_DATA: FormData = {
  studentName: '',
  studentAge: '',
  guardianName: '',
  phoneNumber: '',
};

const PLACEHOLDER_REQUIREMENTS = [
  'Requirement 1 — to be provided by institution',
  'Requirement 2 — to be provided by institution',
  'Requirement 3 — to be provided by institution',
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function AdmissionsPage() {
  // Form state
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [formState, setFormState] = useState<FormState>('idle');
  const [formErrors, setFormErrors] = useState<FormErrors>({});

  // ── Handlers ────────────────────────────────────────────────────────────────

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for field on change
    setFormErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function validate(): FormErrors {
    const errors: FormErrors = {};

    if (!formData.studentName.trim()) {
      errors.studentName = 'Student\'s full name is required.';
    }

    const age = parseInt(formData.studentAge, 10);
    if (!formData.studentAge) {
      errors.studentAge = 'Student\'s age is required.';
    } else if (isNaN(age) || age < 3 || age > 18) {
      errors.studentAge = 'Please enter a valid age between 3 and 18.';
    }

    if (!formData.phoneNumber.trim()) {
      errors.phoneNumber = 'Phone number is required.';
    } else if (!/^\d{10,}$/.test(formData.phoneNumber.trim())) {
      errors.phoneNumber = 'Phone number must be at least 10 digits (numbers only).';
    }

    return errors;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setFormState('error');
      return;
    }

    setFormErrors({});
    setFormState('submitting');

    setTimeout(() => {
      setFormState('success');
    }, 1500);
  }

  function handleReset() {
    setFormData(INITIAL_FORM_DATA);
    setFormErrors({});
    setFormState('idle');
  }

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <div>
      {/* ── 1. PageHero ─────────────────────────────────────────────────────── */}
      <PageHero
        title="Admissions"
        subtitle="Begin your Qur'anic education journey at AL-MUSTAFEED."
        breadcrumb="Join Us"
      />

      {/* ── 2. Welcome Intro ─────────────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="section-heading">Welcome to AL-MUSTAFEED Admissions</h2>
            <p className="text-gray-600 mt-4 leading-relaxed">
              We welcome prospective students of all ages to join our growing community of
              Qur'anic learners. Whether your child is beginning their Qur'anic journey or
              continuing their studies, AL-MUSTAFEED provides a nurturing, structured and
              supportive learning environment.
            </p>
          </div>

          {/* Quick info badges */}
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4 mt-6 sm:mt-8">
            {[
              { emoji: '📚', label: 'Open to all prospective students' },
              { emoji: '🕌', label: 'Qur\'anic & Islamic education' },
              { emoji: '📍', label: 'Tamale, Sagnarigu, Ghana' },
            ].map(({ emoji, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-800 font-medium px-3.5 sm:px-5 py-2 sm:py-3 rounded-full text-xs sm:text-sm shadow-sm"
              >
                <span className="text-base sm:text-lg">{emoji}</span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Admission Requirements ────────────────────────────────────────── */}
      <section className="section-padding bg-green-50">
        <div className="container-custom">
          <h2 className="section-heading text-center mb-12">Admission Requirements</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 items-start">
            {/* Left — Requirements list */}
            <div>
              <div className="card border border-green-200 bg-white p-5 sm:p-8">
                <h3 className="font-heading text-xl font-semibold text-primary mb-6 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-gold" />
                  Requirements for Admission
                </h3>

                <ul className="space-y-4 mb-8">
                  {PLACEHOLDER_REQUIREMENTS.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                      <span className="text-gray-500 italic">{req}</span>
                    </li>
                  ))}
                </ul>

                {/* Amber info note */}
                <div className="flex items-start gap-3 bg-amber-50 border border-amber-300 text-amber-800 rounded-lg p-4 text-sm">
                  <AlertTriangle className="w-5 h-5 mt-0.5 shrink-0 text-amber-500" />
                  <p>
                    ℹ️ The official admission requirements will be published here when provided
                    by AL-MUSTAFEED.
                  </p>
                </div>
              </div>
            </div>

            {/* Right — Student attire */}
            <div>
              <div className="card border border-green-200 bg-white p-5 sm:p-8">
                <h3 className="font-heading text-xl font-semibold text-primary mb-5 sm:mb-6 flex items-center gap-2">
                  <User className="w-5 h-5 text-gold" />
                  Required Student Attire
                </h3>

                {/* Official Student Attire Photograph */}
                <div className="rounded-xl overflow-hidden bg-green-50/50 border border-green-100 p-3 sm:p-4 mb-5 flex justify-center">
                  <img
                    src="/images/student-attire.jpeg"
                    alt="Official AL-MUSTAFEED Required Student Attire"
                    className="w-full max-w-xs sm:max-w-sm max-h-[420px] object-contain rounded-lg shadow-sm"
                  />
                </div>

                <p className="text-sm text-gray-600 text-center">
                  Official AL-MUSTAFEED student attire. Contact the institution on{' '}
                  <a href="tel:0548863530" className="text-primary font-semibold hover:underline">
                    0548863530
                  </a>{' '}
                  for full uniform details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Fee Information ───────────────────────────────────────────────── */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            {/* Large gold fee amount */}
            <div className="text-5xl sm:text-7xl font-heading font-bold text-gold mb-2 tracking-tight">
              GH₵2
            </div>
            <p className="text-gold font-semibold text-base sm:text-lg uppercase tracking-widest mb-5 sm:mb-6">
              Compulsory Daily Student Fee
            </p>

            <p className="text-green-100 leading-relaxed mb-4">
              The institution charges a compulsory daily student fee of GH₵2. This fee is
              paid on a daily basis and contributes to the smooth running of the institution's
              educational programmes.
            </p>

            <p className="text-green-200 text-sm mb-8">
              For enquiries about the fee structure, please contact the institution directly.
            </p>

            <a
              href="tel:0548863530"
              className="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white hover:text-primary transition-colors duration-200"
            >
              <Phone className="w-4 h-4" />
              Call: 0548863530
            </a>
          </div>
        </div>
      </section>

      {/* ── 5. Admission Enquiry Form ─────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="section-heading">Admission Enquiry</h2>
              <p className="section-subheading mt-3">
                Complete the form below and we will get back to you with more information
                about enrolling at AL-MUSTAFEED.
              </p>
            </div>

            {/* Success / info message after simulated submit */}
            {formState === 'success' && (
              <div className="mb-8 flex items-start gap-3 bg-amber-50 border border-amber-300 text-amber-800 rounded-xl p-5">
                <AlertTriangle className="w-6 h-6 mt-0.5 shrink-0 text-amber-500" />
                <div>
                  <p className="font-semibold mb-1">⚠️ Enquiry Received</p>
                  <p className="text-sm leading-relaxed">
                    Thank you for your enquiry. This form requires backend configuration before
                    enquiries can be submitted electronically. Please contact us directly at{' '}
                    <a href="tel:0548863530" className="underline font-semibold">
                      0548863530
                    </a>
                    .
                  </p>
                  <button
                    onClick={handleReset}
                    className="mt-3 text-sm underline text-amber-700 hover:text-amber-900"
                  >
                    Submit another enquiry
                  </button>
                </div>
              </div>
            )}

            {formState !== 'success' && (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="card border border-gray-200 p-5 sm:p-8 space-y-5 sm:space-y-6"
              >
                {/* Student's Full Name */}
                <div>
                  <label
                    htmlFor="studentName"
                    className="block text-sm font-semibold text-gray-700 mb-1"
                  >
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4 text-primary" />
                      Student's Full Name <span className="text-red-500 ml-0.5">*</span>
                    </span>
                  </label>
                  <input
                    id="studentName"
                    name="studentName"
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={handleInputChange}
                    placeholder="Enter student's full name"
                    className={`w-full border rounded-lg px-4 py-3 text-gray-800 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary transition ${
                      formErrors.studentName
                        ? 'border-red-400 bg-red-50'
                        : 'border-gray-300 bg-white'
                    }`}
                  />
                  {formErrors.studentName && (
                    <p className="mt-1 text-xs text-red-500">{formErrors.studentName}</p>
                  )}
                </div>

                {/* Student's Age */}
                <div>
                  <label
                    htmlFor="studentAge"
                    className="block text-sm font-semibold text-gray-700 mb-1"
                  >
                    <span className="flex items-center gap-1">
                      <Hash className="w-4 h-4 text-primary" />
                      Student's Age <span className="text-red-500 ml-0.5">*</span>
                    </span>
                  </label>
                  <input
                    id="studentAge"
                    name="studentAge"
                    type="number"
                    required
                    min={3}
                    max={18}
                    value={formData.studentAge}
                    onChange={handleInputChange}
                    placeholder="Enter student's age (3 – 18)"
                    className={`w-full border rounded-lg px-4 py-3 text-gray-800 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary transition ${
                      formErrors.studentAge
                        ? 'border-red-400 bg-red-50'
                        : 'border-gray-300 bg-white'
                    }`}
                  />
                  {formErrors.studentAge && (
                    <p className="mt-1 text-xs text-red-500">{formErrors.studentAge}</p>
                  )}
                </div>

                {/* Parent/Guardian's Name */}
                <div>
                  <label
                    htmlFor="guardianName"
                    className="block text-sm font-semibold text-gray-700 mb-1"
                  >
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-primary" />
                      Parent/Guardian's Name{' '}
                      <span className="text-gray-400 font-normal text-xs ml-1">
                        (where applicable)
                      </span>
                    </span>
                  </label>
                  <input
                    id="guardianName"
                    name="guardianName"
                    type="text"
                    value={formData.guardianName}
                    onChange={handleInputChange}
                    placeholder="Enter parent or guardian's name"
                    className="w-full border border-gray-300 bg-white rounded-lg px-4 py-3 text-gray-800 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phoneNumber"
                    className="block text-sm font-semibold text-gray-700 mb-1"
                  >
                    <span className="flex items-center gap-1">
                      <Phone className="w-4 h-4 text-primary" />
                      Phone Number <span className="text-red-500 ml-0.5">*</span>
                    </span>
                  </label>
                  <input
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    required
                    pattern="[0-9]{10,}"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    placeholder="e.g. 0541234567"
                    className={`w-full border rounded-lg px-4 py-3 text-gray-800 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary transition ${
                      formErrors.phoneNumber
                        ? 'border-red-400 bg-red-50'
                        : 'border-gray-300 bg-white'
                    }`}
                  />
                  {formErrors.phoneNumber && (
                    <p className="mt-1 text-xs text-red-500">{formErrors.phoneNumber}</p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {formState === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting…
                    </>
                  ) : (
                    'Submit Enquiry'
                  )}
                </button>

                {/* Form notes */}
                <div className="pt-2 border-t border-gray-100 space-y-2 text-center">
                  <p className="text-xs text-gray-400">
                    🔒 Your enquiry will be handled securely and confidentially.
                  </p>
                  <p className="text-sm text-gray-500">
                    Prefer to call? Reach us at{' '}
                    <a
                      href="tel:0548863530"
                      className="text-primary font-semibold hover:underline"
                    >
                      0548863530
                    </a>{' '}
                    or{' '}
                    <a
                      href="tel:0206094019"
                      className="text-primary font-semibold hover:underline"
                    >
                      0206094019
                    </a>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── 6. Contact CTA ───────────────────────────────────────────────────── */}
      <section className="section-padding bg-green-50">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="section-heading">Have Questions?</h2>
            <p className="section-subheading mt-2">
              Our team is ready to assist you with any admissions queries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-10">
            {/* Phone card */}
            <div className="card border border-green-200 bg-white p-6 flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-primary">Call Us</h3>
              <div className="space-y-1">
                <a
                  href="tel:0548863530"
                  className="block text-gray-700 font-medium hover:text-primary transition-colors"
                >
                  0548863530
                </a>
                <a
                  href="tel:0206094019"
                  className="block text-gray-700 font-medium hover:text-primary transition-colors"
                >
                  0206094019
                </a>
              </div>
              <p className="text-xs text-gray-400">Available during school hours</p>
            </div>

            {/* Location card */}
            <div className="card border border-green-200 bg-white p-6 flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-primary">
                Visit Us
              </h3>
              <div className="space-y-1 text-gray-700">
                <p className="font-medium">AL-MUSTAFEED</p>
                <p className="text-sm text-gray-500">Qur'an Learning Institution</p>
                <p className="text-sm text-gray-600">Sagnarigu, Tamale, Ghana</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <Landmark className="w-3 h-3" />
                <span>Northern Region, Ghana</span>
              </div>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <div className="text-center">
            <a
              href="https://wa.me/233548863530?text=Assalamu%20Alaikum.%20I%20would%20like%20to%20enquire%20about%20admission%20at%20AL-MUSTAFEED."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-8 py-3 rounded-full shadow-md transition-colors duration-200"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
            <p className="mt-3 text-xs text-gray-400">
              Tap to open a pre-filled WhatsApp message
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
