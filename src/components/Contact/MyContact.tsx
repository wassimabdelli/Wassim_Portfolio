import { useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

const CONTACT_EMAIL = 'abdelliwassim100@gmail.com'
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || ''

const SUBJECT_OPTIONS = [
  'Project Inquiry',
  'Collaboration',
  'Opportunity',
  'Just saying hi',
] as const

const INITIAL_FORM_DATA: ContactFormData = {
  name: '',
  email: '',
  subject: SUBJECT_OPTIONS[0],
  message: '',
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function MyContact() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM_DATA)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [submitError, setSubmitError] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const copyTimeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current)
      }
      copyTimeoutRef.current = window.setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      setCopied(false)
    }
  }

  const validateForm = (data: ContactFormData): FormErrors => {
    const nextErrors: FormErrors = {}

    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.'
    }

    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!data.subject.trim()) {
      nextErrors.subject = 'Please select a topic.'
    }

    if (data.message.trim().length < 10) {
      nextErrors.message = 'Your message must be at least 10 characters long.'
    }

    return nextErrors
  }

  const handleFieldChange = (
    field: keyof ContactFormData,
    value: string,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (status === 'error') {
      setStatus('idle')
      setSubmitError('')
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const validationErrors = validateForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    setSubmitError('')
    setStatus('submitting')

    try {
      if (WEB3FORMS_ACCESS_KEY) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: `[Portfolio] ${formData.subject}`,
            message: formData.message.trim(),
          }),
        })

        const result: { success?: boolean; message?: string } =
          await response.json()

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || 'Unable to send your message right now.',
          )
        }
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 700))
      }

      setStatus('success')
    } catch (err) {
      setStatus('error')
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Something went wrong while sending your message. Please try again.',
      )
    }
  }

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA)
    setErrors({})
    setSubmitError('')
    setStatus('idle')
  }

  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto px-6 py-16 md:py-24 relative"
    >
      {/* Subtle ambient lime radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-80 w-80 sm:h-[420px] sm:w-[420px] rounded-full bg-[#A3E635]/30 blur-3xl opacity-20"
      />

      {/* Section Header */}
      <div className="relative mb-14 space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-3.5 py-1 font-mono text-xs tracking-wider text-lime-400">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          04. GET IN TOUCH
        </span>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-50 leading-tight">
          Let&apos;s build something{' '}
          <span className="text-[#A3E635]">impactful.</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
          Have a project in mind, a technical challenge, or an opportunity to
          discuss? Drop a message and I&apos;ll get back to you quickly.
        </p>
      </div>

      {/* Asymmetric 2-Column Layout */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column — Direct Channels & Status */}
        <div className="lg:col-span-5 space-y-4">
          {/* Availability & Location Card */}
          <div className="rounded-2xl border border-white/10 bg-[#0D1320]/80 p-5 backdrop-blur-md">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A3E635] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#A3E635]" />
              </span>
              <p className="text-sm font-semibold text-slate-100">
                Open to collaborations &amp; new challenges
              </p>
            </div>

            <div className="mt-3 flex items-center gap-2 font-mono text-xs text-slate-400">
              <MapPin
                className="h-3.5 w-3.5 text-[#A3E635] shrink-0"
                aria-hidden="true"
              />
              <span>Tunis, Tunisia • UTC+1</span>
            </div>
          </div>

          {/* Interactive Email Card */}
          <div className="group rounded-2xl border border-white/10 bg-[#0D1320]/80 p-5 backdrop-blur-md transition-all duration-300 hover:border-[#A3E635]/50 hover:shadow-[0_0_30px_rgba(163,230,53,0.1)]">
            <div className="flex items-center justify-between gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex min-w-0 items-center gap-3.5 focus:outline-none"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-lime-400/25 bg-lime-400/10 text-[#A3E635] transition-transform duration-200 group-hover:scale-105">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    EMAIL
                  </p>
                  <p className="mt-0.5 truncate text-sm font-medium text-slate-100 transition-colors group-hover:text-[#A3E635]">
                    {CONTACT_EMAIL}
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs transition-all duration-200 cursor-pointer ${
                  copied
                    ? 'border-[#A3E635]/50 bg-[#A3E635]/15 text-[#A3E635]'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:bg-white/10 hover:text-white'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Links — 2-Column Grid */}
          <div className="grid grid-cols-2 gap-4">
            <a
              href="https://github.com/wassimabdelli"
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl border border-white/10 bg-[#0D1320]/80 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A3E635]/50 hover:shadow-[0_0_25px_rgba(163,230,53,0.1)]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition-colors group-hover:border-lime-400/30 group-hover:text-[#A3E635]">
                  <FaGithub className="h-5 w-5" aria-hidden="true" />
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A3E635]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-100">
                GitHub
              </p>
              <p className="mt-0.5 font-mono text-xs text-slate-400 truncate">
                @wassimabdelli
              </p>
            </a>

            <a
              href="https://www.linkedin.com/in/wassim-abdelli-3486462b3"
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl border border-white/10 bg-[#0D1320]/80 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A3E635]/50 hover:shadow-[0_0_25px_rgba(163,230,53,0.1)]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition-colors group-hover:border-lime-400/30 group-hover:text-[#A3E635]">
                  <FaLinkedin className="h-5 w-5" aria-hidden="true" />
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A3E635]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-100">
                LinkedIn
              </p>
              <p className="mt-0.5 font-mono text-xs text-slate-400 truncate">
                Wassim Abdelli
              </p>
            </a>
          </div>

          {/* Direct Line / Phone Card */}
          <a
            href="tel:+21625815018"
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0D1320]/80 p-5 backdrop-blur-md transition-all duration-300 hover:border-white/25"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors group-hover:border-lime-400/30 group-hover:text-[#A3E635]">
                <Phone className="h-4.5 w-4.5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  DIRECT LINE
                </p>
                <p className="mt-0.5 font-mono text-sm font-medium text-slate-200 transition-colors group-hover:text-white">
                  +216 25 815 018
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 text-slate-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A3E635]"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Right Column — Bento Glassmorphism Form Card */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-white/10 bg-[#0D1320]/85 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_50px_rgba(163,230,53,0.06)]">
            {/* Studio / Terminal Top Bar */}
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 text-[#A3E635]">
                <span aria-hidden="true">●</span>
                <span>Online</span>
              </span>
            </div>

            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-lime-400/30 bg-lime-400/15 text-[#A3E635] shadow-[0_0_30px_rgba(163,230,53,0.2)]">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>

                <h2 className="mt-6 text-2xl font-bold tracking-tight text-slate-50">
                  Message Sent!
                </h2>

                <p className="mt-2.5 max-w-md text-sm text-slate-400 leading-relaxed">
                  Thanks for reaching out,{' '}
                  <span className="font-medium text-slate-200">
                    {formData.name}
                  </span>
                  . I&apos;ve received your note about{' '}
                  <span className="font-mono text-xs text-[#A3E635]">
                    {formData.subject}
                  </span>{' '}
                  and will get back to you soon.
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 inline-flex items-center gap-2 rounded-xl border border-lime-400/35 bg-lime-400/10 px-5 py-2.5 font-mono text-xs font-semibold text-[#A3E635] transition-all duration-200 hover:border-lime-400/60 hover:bg-lime-400/20 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Quick Subject Selector */}
                <div>
                  <label className="mb-2.5 block font-mono text-xs uppercase tracking-wider text-slate-400">
                    Topic
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SUBJECT_OPTIONS.map((option) => {
                      const isSelected = formData.subject === option
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleFieldChange('subject', option)}
                          aria-pressed={isSelected}
                          className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all duration-200 cursor-pointer ${
                            isSelected
                              ? 'border-[#A3E635] bg-[#A3E635]/15 text-[#A3E635] font-semibold shadow-[0_0_20px_rgba(163,230,53,0.18)]'
                              : 'border-white/10 bg-[#090D16]/70 text-slate-400 hover:border-white/25 hover:text-slate-200'
                          }`}
                        >
                          {option}
                        </button>
                      )
                    })}
                  </div>
                  {errors.subject && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="Full name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full rounded-xl border bg-[#090D16]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#A3E635]/60 focus:outline-none focus:ring-2 focus:ring-[#A3E635]/20 transition-all ${
                        errors.name ? 'border-rose-500/60' : 'border-white/10'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) =>
                        handleFieldChange('email', e.target.value)
                      }
                      placeholder="name@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full rounded-xl border bg-[#090D16]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#A3E635]/60 focus:outline-none focus:ring-2 focus:ring-[#A3E635]/20 transition-all ${
                        errors.email ? 'border-rose-500/60' : 'border-white/10'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      handleFieldChange('message', e.target.value)
                    }
                    placeholder="Tell me about your project, timeline, or how we can work together..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full resize-none rounded-xl border bg-[#090D16]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#A3E635]/60 focus:outline-none focus:ring-2 focus:ring-[#A3E635]/20 transition-all ${
                      errors.message ? 'border-rose-500/60' : 'border-white/10'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submission Error Banner */}
                {status === 'error' && submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                      aria-hidden="true"
                    />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#A3E635] px-6 py-3.5 text-sm font-bold text-slate-950 transition-all duration-200 hover:bg-lime-300 hover:shadow-[0_0_30px_rgba(163,230,53,0.35)] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default MyContact
