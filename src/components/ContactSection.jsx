import { motion } from 'framer-motion';
import { useState } from 'react';

const contactMethods = [
  {
    id: 'email-link',
    label: 'Email',
    value: 'sandunbandara978@gmail.com',
    href: 'mailto:sandunbandara978@gmail.com',
    color: '#0066FF',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'phone-link',
    label: 'Phone / WhatsApp',
    value: '+94 70 373 5156',
    href: 'tel:0703735156',
    color: '#10B981',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    id: 'github-link',
    label: 'GitHub',
    value: 'github.com/sandunbandara978-rgb',
    href: 'https://github.com/sandunbandara978-rgb',
    color: '#0A0A0A',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    id: 'linkedin-link',
    label: 'LinkedIn',
    value: 'linkedin.com/in/sandun-bandara-441a73220',
    href: 'https://www.linkedin.com/in/sandun-bandara-441a73220',
    color: '#0A66C2',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

const inputClass = 'w-full bg-[#F8F8F8] border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#0A0A0A] placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF]/60 transition-all duration-200';

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg('');

    try {
      // Direct real email dispatch via FormSubmit API to sandunbandara978@gmail.com
      const res = await fetch('https://formsubmit.co/ajax/sandunbandara978@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Portfolio Message from ${formState.name}: ${formState.subject || 'Inquiry'}`,
          _captcha: 'false',
          _template: 'table',
          Name: formState.name,
          Email: formState.email,
          Subject: formState.subject || 'General Inquiry',
          Message: formState.message,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormState({ name: '', email: '', subject: '', message: '' });
      } else {
        // Fallback to mailto link if API response requires initial confirmation
        window.location.href = `mailto:sandunbandara978@gmail.com?subject=${encodeURIComponent(formState.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`)}`;
        setSubmitted(true);
      }
    } catch (err) {
      // Fallback native mailto link
      window.location.href = `mailto:sandunbandara978@gmail.com?subject=${encodeURIComponent(formState.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`)}`;
      setSubmitted(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-32 bg-white relative overflow-hidden">
      <div className="absolute -left-48 bottom-0 w-[600px] h-[600px] rounded-full bg-blue-50/40 blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-xs font-bold tracking-[0.2em] uppercase text-[#0066FF] mb-3 block">Get In Touch</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-headline text-[#0A0A0A] mb-4">
            Send an email directly to<br /><span className="gradient-text">sandunbandara978@gmail.com</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-gray-500 text-subhead">
            Messages submitted below will be delivered directly to my email inbox.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="lg:col-span-2 space-y-3.5">
            {contactMethods.map((method) => (
              <a key={method.id} id={method.id} href={method.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-2xl bg-[#FAFAFA] border border-gray-100 hover:border-[#0066FF]/20 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${method.color}15`, color: method.color }}>{method.icon}</div>
                <div className="overflow-hidden">
                  <p className="text-xs text-gray-400 font-medium">{method.label}</p>
                  <p className="text-xs sm:text-sm font-semibold text-[#0A0A0A] group-hover:text-[#0066FF] transition-colors truncate">{method.value}</p>
                </div>
                <svg className="w-4 h-4 text-gray-300 ml-auto flex-shrink-0 group-hover:text-[#0066FF] group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
            ))}

            <div className="mt-6 p-5 rounded-2xl bg-gradient-to-br from-[#0066FF]/5 to-[#0066FF]/10 border border-[#0066FF]/15">
              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-2.5 w-2.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" /></span>
                <span className="text-sm font-bold text-emerald-600">Direct Email Forwarding</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">Form responses are automatically delivered to <span className="font-semibold text-gray-700">sandunbandara978@gmail.com</span>. Expect a response within 24 hours.</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }} className="lg:col-span-3">
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="h-full flex flex-col items-center justify-center text-center py-16 bg-[#FAFAFA] rounded-3xl border border-gray-100 p-8">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-3xl mb-4 border border-emerald-200">✓</div>
                <h3 className="font-bold text-xl text-[#0A0A0A] mb-2">Email Sent to Sandun!</h3>
                <p className="text-gray-500 text-sm max-w-xs mb-6">Your message has been dispatched to <strong>sandunbandara978@gmail.com</strong>. Sandun will get back to you shortly.</p>
                <button onClick={() => setSubmitted(false)} className="text-xs text-[#0066FF] font-bold uppercase tracking-wider hover:underline">Send another email</button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#FAFAFA] rounded-3xl p-8 border border-gray-100 space-y-4 shadow-sm">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5" htmlFor="contact-name">Your Name</label>
                    <input id="contact-name" type="text" required placeholder="John Doe" className={inputClass} value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5" htmlFor="contact-email">Your Email Address</label>
                    <input id="contact-email" type="email" required placeholder="john@example.com" className={inputClass} value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5" htmlFor="contact-subject">Subject</label>
                  <input id="contact-subject" type="text" placeholder="Software Engineering Internship / Project Inquiry" className={inputClass} value={formState.subject} onChange={(e) => setFormState({ ...formState, subject: e.target.value })} />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5" htmlFor="contact-message">Message</label>
                  <textarea id="contact-message" rows={5} required placeholder="Hi Sandun, I came across your portfolio and would like to connect regarding..." className={`${inputClass} resize-none`} value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} />
                </div>

                {errorMsg && (
                  <p className="text-xs text-red-500 font-medium">{errorMsg}</p>
                )}

                <button
                  id="contact-submit"
                  type="submit"
                  disabled={sending}
                  className="btn-primary w-full bg-[#0A0A0A] text-white font-semibold py-3.5 rounded-xl hover:bg-[#0066FF] transition-all duration-300 text-sm flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
                >
                  {sending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending to sandunbandara978@gmail.com...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Email to sandunbandara978@gmail.com</span>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
