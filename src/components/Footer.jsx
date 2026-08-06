const footerLinks = {
  Connect: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sandun-bandara-441a73220' },
    { label: 'GitHub', href: 'https://github.com/sandunbandara978-rgb' },
    { label: 'Email', href: 'mailto:sandunbandara978@gmail.com' },
    { label: 'Phone / WhatsApp', href: 'tel:0703735156' },
  ],
  Education: [
    { label: 'University of Vavuniya - BICT (Hons) (2023–Present)', href: '#about' },
    { label: 'Peradeniya Central College (2020–2022)', href: '#about' },
    { label: 'Sarasavi Uyana College (2008–2019)', href: '#about' },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#0A0A0A] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
                <span className="text-[#0A0A0A] font-black text-sm">S</span>
              </div>
              <span className="font-semibold tracking-tight text-lg">Sandun Bandara<span className="text-[#0066FF]">.</span></span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm mb-6">
              Bachelor of Information and Communication Technology (BICT Hons) Undergraduate at the University of Vavuniya. Building modern web applications, exploring scalable systems, and seeking Software Engineering internship opportunities.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-semibold">
              <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" /></span>
              Open to Software Engineering Internships & Grad Roles
            </div>
          </div>
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-bold tracking-[0.15em] uppercase text-gray-500 mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target={link.href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" className="text-xs sm:text-sm text-gray-400 hover:text-white transition-colors duration-200 inline-block">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">© {year} Sandun Bandara. Built with React, Tailwind & Framer Motion.</p>
          <div className="flex items-center gap-6 text-xs text-gray-500">
            <a href="#hero" className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
              Back to top
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
