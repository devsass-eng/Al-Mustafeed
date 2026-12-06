import React, { useState } from 'react';
import { Phone, MapPin, Clock, AlertTriangle } from 'lucide-react';
import PageHero from '../components/PageHero';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type SubmitState = 'idle' | 'submitting' | 'done';

interface FormData {
  name: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const WHATSAPP_HREF =
  'https://wa.me/233548863530?text=Assalamu%20Alaikum.%20I%20would%20like%20to%20make%20an%20enquiry%20about%20AL-MUSTAFEED.';

// ---------------------------------------------------------------------------
// WhatsApp SVG Icon (inline — consistent with WhatsAppButton component)
// ---------------------------------------------------------------------------

const WhatsAppIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 24,
  color = '#25D366',
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    width={size}
    height={size}
    fill={color}
    aria-hidden="true"
  >
    <path d="M16.003 2.667C8.638 2.667 2.667 8.637 2.667 16c0 2.363.618 4.676 1.793 6.71L2.667 29.333l6.823-1.788A13.29 13.29 0 0 0 16.003 29.333C23.367 29.333 29.333 23.363 29.333 16S23.367 2.667 16.003 2.667zm0 24.267a11.0 11.0 0 0 1-5.618-1.541l-.402-.24-4.052 1.062 1.08-3.943-.263-.416A10.966 10.966 0 0 1 5.001 16c0-6.072 4.93-11 11.002-11 6.07 0 11 4.928 11 11s-4.93 11-11 11zm6.045-8.235c-.33-.167-1.957-.965-2.26-1.075-.303-.11-.524-.167-.745.167-.22.333-.856 1.075-1.05 1.296-.193.22-.386.248-.716.083-.33-.166-1.395-.514-2.657-1.638-.982-.875-1.645-1.957-1.838-2.287-.193-.33-.02-.51.145-.675.15-.149.33-.388.496-.582.165-.194.22-.333.33-.554.11-.22.055-.415-.027-.582-.083-.166-.745-1.796-1.021-2.46-.27-.647-.543-.56-.745-.57a13.5 13.5 0 0 0-.634-.012c-.22 0-.579.083-.882.415-.303.333-1.158 1.131-1.158 2.76 0 1.63 1.186 3.205 1.351 3.427.166.22 2.334 3.563 5.657 4.996.79.342 1.408.546 1.889.698.794.252 1.517.217 2.088.132.637-.095 1.957-.8 2.233-1.572.276-.773.276-1.435.193-1.572-.082-.138-.303-.22-.634-.387z" />
  </svg>
);

// ---------------------------------------------------------------------------
// ContactInfoCard — reusable card for the left column
// ---------------------------------------------------------------------------

interface ContactInfoCardProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  accentColor?: string;
}

const ContactInfoCard: React.FC<ContactInfoCardProps> = ({
  icon,
  title,
  children,
  accentColor = '#1a5c2e',
}) => (
  <div className="card flex gap-3.5 sm:gap-4 items-start p-4 sm:p-5">
    <div
      className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center"
      style={{ backgroundColor: `${accentColor}1a` }}
    >
      <span style={{ color: accentColor }}>{icon}</span>
    </div>
    <div className="min-w-0">
      <h3 className="font-heading font-semibold text-gray-800 mb-1">{title}</h3>
      {children}
    </div>
  </div>
);

// ---------------------------------------------------------------------------
// ContactPage
// ---------------------------------------------------------------------------

const ContactPage: React.FC = () => {
  // ── Form state ────────────────────────────────────────────────────────────
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    }
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required.';
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Message must be at least 20 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (!validate()) return;

    setSubmitState('submitting');

    setTimeout(() => {
      setSubmitState('done');
    }, 1500);
  };

  // ── Shared input class ────────────────────────────────────────────────────

  const inputClass =
    'w-full border border-gray-300 rounded-lg px-4 py-3 text-base sm:text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-shadow duration-200';

  const errorClass = 'text-red-600 text-sm mt-1';

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div>
      {/* ── 1. Hero ───────────────────────────────────────────────────────── */}
      <PageHero
        title="Contact Us"
        subtitle="We would love to hear from you. Reach out to AL-MUSTAFEED today."
        breadcrumb="Get In Touch"
      />

      {/* ── 2. Contact Info + Form ────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">

            {/* ── LEFT: Contact Information ─────────────────────────────── */}
            <div>
              <h2 className="section-heading">Get In Touch</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                For enquiries about our programmes, admissions, or anything
                else, feel free to contact us through any of the channels below.
              </p>

              <div className="flex flex-col gap-5">

                {/* Phone Card */}
                <ContactInfoCard
                  icon={<Phone size={22} />}
                  title="Phone"
                >
                  <div className="flex flex-col gap-1 text-sm text-gray-600">
                    <div>
                      <span className="text-xs uppercase tracking-wide text-gray-400 font-medium">
                        Primary Contact
                      </span>
                      <br />
                      <a
                        href="tel:0548863530"
                        className="text-primary font-semibold text-base hover:underline"
                      >
                        0548863530
                      </a>
                    </div>
                    <div className="mt-1">
                      <span className="text-xs uppercase tracking-wide text-gray-400 font-medium">
                        Alternative Contact
                      </span>
                      <br />
                      <a
                        href="tel:0206094019"
                        className="text-primary font-semibold text-base hover:underline"
                      >
                        0206094019
                      </a>
                    </div>
                  </div>
                </ContactInfoCard>

                {/* Location Card */}
                <ContactInfoCard
                  icon={<MapPin size={22} />}
                  title="Location"
                >
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Tamale, Sagnarigu, Behind Batco Wall, Ghana.
                  </p>
                </ContactInfoCard>

                {/* WhatsApp Card */}
                <ContactInfoCard
                  icon={<WhatsAppIcon size={22} color="#25D366" />}
                  title="WhatsApp"
                  accentColor="#25D366"
                >
                  <div className="text-sm text-gray-600">
                    <a
                      href={WHATSAPP_HREF}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-semibold text-base hover:underline"
                      style={{ color: '#25D366' }}
                    >
                      <WhatsAppIcon size={18} color="#25D366" />
                      Chat with us on WhatsApp
                    </a>
                    <p className="mt-1 font-medium text-gray-700">0548863530</p>
                    <p className="mt-1 text-xs text-amber-600 italic">
                      * Subject to confirmation that this number is
                      WhatsApp-enabled.
                    </p>
                  </div>
                </ContactInfoCard>

                {/* Hours Card */}
                <ContactInfoCard
                  icon={<Clock size={22} />}
                  title="Institution Hours"
                >
                  <p className="text-sm text-gray-600 italic">
                    [To be provided by institution]
                  </p>
                </ContactInfoCard>
              </div>
            </div>

            {/* ── RIGHT: Contact Form ───────────────────────────────────── */}
            <div className="bg-gray-50 rounded-2xl p-5 sm:p-8 shadow-sm border border-gray-100">
              <h2 className="font-heading text-2xl font-bold text-gray-800 mb-2">
                Send Us a Message
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                We aim to respond to all enquiries promptly.
              </p>

              {/* Post-submit notice */}
              {submitState === 'done' && (
                <div className="mb-6 flex items-start gap-3 bg-amber-50 border border-amber-300 rounded-lg p-4">
                  <AlertTriangle
                    size={20}
                    className="flex-shrink-0 text-amber-600 mt-0.5"
                  />
                  <p className="text-amber-800 text-sm leading-relaxed">
                    <strong>Thank you for your message.</strong> This contact
                    form requires backend configuration to deliver messages.
                    Please contact us directly at{' '}
                    <a
                      href="tel:0548863530"
                      className="font-semibold underline"
                    >
                      0548863530
                    </a>{' '}
                    or on{' '}
                    <a
                      href={WHATSAPP_HREF}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline"
                      style={{ color: '#25D366' }}
                    >
                      WhatsApp
                    </a>
                    .
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                {/* Full Name */}
                <div className="mb-5">
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Ibrahim Al-Hassan"
                    className={inputClass}
                    disabled={submitState === 'submitting'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className={errorClass} role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div className="mb-5">
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 0548863530"
                    className={inputClass}
                    disabled={submitState === 'submitting'}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {errors.phone && (
                    <p id="phone-error" className={errorClass} role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div className="mb-5">
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Enquiry about Hifz programme"
                    className={inputClass}
                    disabled={submitState === 'submitting'}
                    aria-describedby={
                      errors.subject ? 'subject-error' : undefined
                    }
                  />
                  {errors.subject && (
                    <p id="subject-error" className={errorClass} role="alert">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="mb-7">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your enquiry here… (minimum 20 characters)"
                    className={`${inputClass} resize-y`}
                    minLength={20}
                    disabled={submitState === 'submitting'}
                    aria-describedby={
                      errors.message ? 'message-error' : undefined
                    }
                  />
                  {errors.message && (
                    <p id="message-error" className={errorClass} role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="btn-primary w-full flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                  disabled={submitState === 'submitting'}
                >
                  {submitState === 'submitting' ? (
                    <>
                      {/* Spinner */}
                      <svg
                        className="animate-spin h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v8H4z"
                        />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Google Maps ────────────────────────────────────────────────── */}
      <section className="section-padding bg-green-50">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="section-heading">Find Us</h2>
            <p className="section-subheading">
              AL-MUSTAFEED is located in Tamale, Sagnarigu, Behind Batco Wall,
              Ghana.
            </p>
          </div>

          {/* Map embed */}
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <iframe
              title="AL-MUSTAFEED Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3908.0!2d-0.8530!3d9.4075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAL-MUSTAFEED!5e0!3m2!1sen!2sgh!4v1700000000000!5m2!1sen!2sgh"
              className="w-full h-[280px] sm:h-[360px] md:h-[450px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Approximate-location notice */}
          <div className="mt-5 flex items-start gap-3 bg-amber-50 border border-amber-300 rounded-lg p-4 max-w-3xl mx-auto">
            <AlertTriangle
              size={20}
              className="flex-shrink-0 text-amber-600 mt-0.5"
            />
            <p className="text-amber-800 text-sm leading-relaxed">
              The map location shown is approximate. Please contact AL-MUSTAFEED
              directly for precise directions to{' '}
              <strong>Sagnarigu, Behind Batco Wall, Tamale</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* ── 4. Quick Contact Bar ──────────────────────────────────────────── */}
      <section className="bg-primary text-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/20">

            {/* Call Now tile */}
            <a
              href="tel:0548863530"
              className="group flex flex-col items-center justify-center gap-3 py-7 sm:py-10 px-4 sm:px-6 hover:bg-white/10 transition-colors duration-200 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-gold/30 transition-colors duration-200">
                <Phone size={28} className="text-white" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-white/60 mb-0.5">
                  Reach us directly
                </p>
                <p className="font-heading font-bold text-xl text-white">
                  Call Now
                </p>
                <p className="text-gold font-semibold text-lg mt-0.5">
                  0548863530
                </p>
              </div>
            </a>

            {/* WhatsApp tile */}
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center gap-3 py-7 sm:py-10 px-4 sm:px-6 hover:bg-white/10 transition-colors duration-200 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-gold/30 transition-colors duration-200">
                <WhatsAppIcon size={30} color="#ffffff" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-white/60 mb-0.5">
                  Chat with us
                </p>
                <p className="font-heading font-bold text-xl text-white">
                  WhatsApp
                </p>
                <p className="text-gold font-semibold text-lg mt-0.5">
                  Send a message
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
