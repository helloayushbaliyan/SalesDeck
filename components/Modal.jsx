'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle } from 'lucide-react'

const MODAL_TITLES = {
  lease:   { title: 'Leasing Inquiry',    subtitle: 'Tell us about your space requirements.' },
  sponsor: { title: 'Partnership Inquiry', subtitle: 'Let\'s talk about reaching 40M+ consumers.' },
  event:   { title: 'Venue Inquiry',       subtitle: 'Share your event vision with us.' },
}

export default function Modal({ isOpen, onClose, type = 'lease' }) {
  const [form, setForm]         = useState({ name: '', company: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]   = useState(false)

  const { title, subtitle } = MODAL_TITLES[type] || MODAL_TITLES.lease

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate async — no backend
    setTimeout(() => {
      console.log('[American Dream Inquiry]', { type, ...form })
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  const handleClose = () => {
    onClose()
    // Reset after exit animation
    setTimeout(() => {
      setSubmitted(false)
      setForm({ name: '', company: '', email: '', phone: '', message: '' })
    }, 400)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[500]"
          />

          {/* Modal panel */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-lg mx-auto bg-dream-dark border border-dream-border rounded-2xl z-[501] overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between p-8 border-b border-dream-border">
              <div>
                <p className="text-gold text-xs tracking-[0.3em] uppercase font-body mb-1">American Dream</p>
                <h3 className="font-display text-2xl font-bold text-white">{title}</h3>
                <p className="text-white/50 font-body text-sm mt-1">{subtitle}</p>
              </div>
              <button
                onClick={handleClose}
                className="text-white/40 hover:text-white transition-colors mt-1 ml-4 shrink-0"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  /* ── Success state ── */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center text-center py-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                    >
                      <CheckCircle size={56} className="text-gold mb-6" />
                    </motion.div>
                    <h4 className="font-display text-2xl font-bold text-white mb-3">
                      We'll be in touch within 24 hours.
                    </h4>
                    <p className="text-white/50 font-body text-sm max-w-xs">
                      Your inquiry has been received. Our leasing team will reach out shortly.
                    </p>
                    <button
                      onClick={handleClose}
                      className="mt-8 px-8 py-3 border border-gold text-gold text-xs tracking-widest uppercase font-body hover:bg-gold hover:text-dream-black transition-all duration-300 rounded-md"
                    >
                      Close
                    </button>
                  </motion.div>
                ) : (
                  /* ── Form ── */
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs tracking-widest uppercase text-white/40 font-body mb-2">
                          Full Name *
                        </label>
                        <input
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Jane Smith"
                          className="w-full bg-dream-card border border-dream-border rounded-lg px-4 py-3 text-white font-body text-sm placeholder:text-white/20 focus:outline-none focus:border-gold/50 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs tracking-widest uppercase text-white/40 font-body mb-2">
                          Company *
                        </label>
                        <input
                          name="company"
                          required
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Acme Corp"
                          className="w-full bg-dream-card border border-dream-border rounded-lg px-4 py-3 text-white font-body text-sm placeholder:text-white/20 focus:outline-none focus:border-gold/50 transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-white/40 font-body mb-2">
                        Email *
                      </label>
                      <input
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@acme.com"
                        className="w-full bg-dream-card border border-dream-border rounded-lg px-4 py-3 text-white font-body text-sm placeholder:text-white/20 focus:outline-none focus:border-gold/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-white/40 font-body mb-2">
                        Phone <span className="text-white/20">(optional)</span>
                      </label>
                      <input
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-dream-card border border-dream-border rounded-lg px-4 py-3 text-white font-body text-sm placeholder:text-white/20 focus:outline-none focus:border-gold/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-white/40 font-body mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your needs..."
                        className="w-full bg-dream-card border border-dream-border rounded-lg px-4 py-3 text-white font-body text-sm placeholder:text-white/20 focus:outline-none focus:border-gold/50 transition-colors resize-none"
                      />
                    </div>
                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={loading ? {} : { scale: 1.02 }}
                      whileTap={loading ? {} : { scale: 0.98 }}
                      className="w-full py-4 bg-gold text-dream-black text-xs tracking-[0.25em] uppercase font-body font-semibold rounded-md hover:bg-gold-light transition-all duration-300 disabled:opacity-60"
                    >
                      {loading ? 'Sending…' : 'Submit Inquiry'}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
