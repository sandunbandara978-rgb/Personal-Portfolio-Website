import { motion } from 'framer-motion';

const realProjects = [
  {
    id: 'project-meetingmind',
    title: 'MeetingMind',
    description: 'AI-Powered Smart Meeting Summarizer & Action Item Extraction Platform. Automatically transcribes discussions and extracts key action items.',
    tags: ['React', 'Node.js', 'AI / LLM API', 'Tailwind CSS'],
    metricLabel: 'AI Meeting SaaS',
    image: '/projects/meetingmind.jpg',
    color: '#0066FF',
    bg: '#EBF2FF',
    repoUrl: 'https://github.com/sandunbandara978-rgb/MeetingMind',
  },
  {
    id: 'project-digital-museum',
    title: 'Digital Museum Platform',
    description: 'Immersive Virtual Exhibition & Cultural Heritage Platform featuring interactive artifact showcases, audio curator drawer, and 3D digital museum tours.',
    tags: ['React', 'TypeScript', 'Three.js / WebGL', 'Tailwind'],
    metricLabel: 'Cultural Web App',
    image: '/projects/digital_museum.jpg',
    color: '#8B5CF6',
    bg: '#F5F3FF',
    repoUrl: 'https://github.com/sandunbandara978-rgb/Digital-Musium',
  },
  {
    id: 'project-autocare',
    title: 'AutoCare Management Portal',
    description: 'Comprehensive Vehicle Service & Maintenance System. Features diagnostic tracking, service history logs, and automated appointment scheduling.',
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    metricLabel: 'Vehicle Service System',
    image: '/projects/autocare.jpg',
    color: '#10B981',
    bg: '#ECFDF5',
    repoUrl: 'https://github.com/sandunbandara978-rgb/Auto-Care',
  },
  {
    id: 'project-airforce',
    title: 'Air Force Operational Portal',
    description: 'Command Center & Aviation Fleet Management Portal. Provides real-time fleet telemetry visualization, mission status, and resource allocation.',
    tags: ['React', 'Dashboard UI', 'REST API', 'Chart.js'],
    metricLabel: 'Aviation Command UI',
    image: '/projects/airforce.jpg',
    color: '#3B82F6',
    bg: '#EFF6FF',
    repoUrl: 'https://github.com/sandunbandara978-rgb/Air-Force',
  },
  {
    id: 'project-jobportal',
    title: 'Job Recruitment Portal',
    description: 'Full-stack recruitment and job application platform with search filters, candidate resume management, and employer recruitment pipelines.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    metricLabel: 'Recruitment Web App',
    image: '/projects/jobportal.jpg',
    color: '#EC4899',
    bg: '#FDF2F8',
    repoUrl: 'https://github.com/sandunbandara978-rgb/Job-portal',
  },
  {
    id: 'project-hostel',
    title: 'Hostel Management System',
    description: 'University hostel room allocation and resident student management system with maintenance ticket tracking and room status dashboards.',
    tags: ['PHP', 'MySQL', 'Full-Stack', 'Web Portal'],
    metricLabel: 'Campus System',
    image: '/projects/hostel.jpg',
    color: '#F59E0B',
    bg: '#FFFBEB',
    repoUrl: 'https://github.com/sandunbandara978-rgb/Hostal-Management-system-01',
  },
  {
    id: 'project-herbal',
    title: 'Herbal E-Commerce Platform',
    description: 'Organic wellness and herbal product e-commerce web application with product catalog filters, shopping cart, and online checkout flow.',
    tags: ['React', 'Node.js', 'E-Commerce', 'Tailwind'],
    metricLabel: 'Wellness E-Store',
    image: '/projects/herbal.jpg',
    color: '#10B981',
    bg: '#ECFDF5',
    repoUrl: 'https://github.com/sandunbandara978-rgb/Herble-web-site',
  },
  {
    id: 'project-watch',
    title: 'Luxury Watch Store',
    description: 'High-end timepiece showcase and luxury e-commerce web application with dark obsidian theme, product specifications, and shopping cart.',
    tags: ['React', 'JavaScript', 'CSS Grid', 'UI Design'],
    metricLabel: 'Luxury E-Commerce',
    image: '/projects/watch.jpg',
    color: '#D97706',
    bg: '#FEF3C7',
    repoUrl: 'https://github.com/sandunbandara978-rgb/Watch',
  },
  {
    id: 'project-voting',
    title: 'Project Voting System',
    description: 'Secure digital voting and poll management web application for student council elections and community decision making.',
    tags: ['React', 'Node.js', 'Express', 'Security'],
    metricLabel: 'Digital Voting App',
    image: '/projects/voting.jpg',
    color: '#6366F1',
    bg: '#EEF2FF',
    repoUrl: 'https://github.com/sandunbandara978-rgb/Project-Voting',
  },
];

export default function WorkSection() {
  return (
    <section id="work" className="py-32 bg-[#FAFAFA] relative">
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.2em] uppercase text-[#0066FF] mb-3 block"
            >
              My Real GitHub Projects
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-headline text-[#0A0A0A]"
            >
              Real applications built &
              <br />
              <span className="gradient-text">published on GitHub.</span>
            </motion.h2>
          </div>
          <motion.a
            href="https://github.com/sandunbandara978-rgb"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold text-[#0066FF] hover:underline underline-offset-4 flex items-center gap-1.5 self-start md:self-auto"
          >
            Explore @sandunbandara978-rgb on GitHub
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {realProjects.map((project, i) => (
            <motion.article
              id={project.id}
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200/80 hover:border-transparent hover:shadow-2xl transition-all duration-500 group flex flex-col justify-between"
            >
              {/* Project Image Photograph with Resilient Fallback */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 border-b border-gray-100">
                <img
                  src={project.image}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="absolute top-3 right-3 z-10">
                  <span
                    className="inline-block px-3 py-1 rounded-full text-[11px] font-bold shadow-sm backdrop-blur-md"
                    style={{ backgroundColor: `${project.bg}`, color: project.color }}
                  >
                    {project.metricLabel}
                  </span>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#0A0A0A] mb-2 group-hover:text-[#0066FF] transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-5">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-gray-100 text-xs font-bold text-[#0A0A0A] group-hover:text-[#0066FF] transition-colors"
                >
                  <span>View Repository on GitHub</span>
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
