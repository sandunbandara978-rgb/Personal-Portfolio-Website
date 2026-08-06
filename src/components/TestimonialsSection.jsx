import { motion } from 'framer-motion';

const testimonials = [
  { id: 'testi-1', name: 'Aisha Kamara', role: 'CTO, Nexus Analytics', avatar: '👩🏾‍💼', body: 'Sandun is exceptional. He delivered a pixel-perfect, blazing-fast dashboard in half the time we expected. His attention to detail and proactive communication made him feel like an extension of our own team.', rating: 5 },
  { id: 'testi-2', name: 'Marcus Chen', role: 'Founder, Bloom Finance', avatar: '👨🏻‍💻', body: "Working with Sandun was a game-changer. He doesn't just write code — he thinks deeply about the product. Our app went from concept to App Store in 10 weeks with a 4.9★ rating on launch day.", rating: 5 },
  { id: 'testi-3', name: 'Sofia Reyes', role: 'Design Director, Studio Craft', avatar: '👩🏽‍🎨', body: 'Sandun is the rare engineer who genuinely understands design. He translated our Figma prototypes with zero fidelity loss and added micro-interactions we hadn\'t even thought of. Absolutely recommend.', rating: 5 },
];

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="py-28 bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[#0066FF]/6 blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-14">
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-xs font-bold tracking-[0.2em] uppercase text-[#0066FF] mb-3 block">Testimonials</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-headline text-white">
            Trusted by builders<br /><span className="text-gray-500">who ship great products.</span>
          </motion.h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.article
              id={t.id}
              key={t.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="glass-dark rounded-3xl p-6 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
            >
              <div className="text-4xl text-[#0066FF]/40 font-serif leading-none mb-4">"</div>
              <p className="text-sm text-gray-300 leading-relaxed mb-6">{t.body}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-lg">{t.avatar}</div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
                <Stars count={t.rating} />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
