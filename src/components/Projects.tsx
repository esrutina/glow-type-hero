import { motion } from 'framer-motion';
import { GitBranch, ExternalLink, FolderOpen, Loader } from 'lucide-react';

const completedProjects = [
  {
    title: 'Smart Journal',
    description: 'A journal application that allows users to organize notes and manage daily entries.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    github: 'https://github.com/esrutina/smart-journal',
    image: null,
  },
  {
    title: 'Ruya Hotel Reservation System',
    description: 'A desktop hotel reservation system built with Java Swing for managing rooms, customers, and reservations.',
    technologies: ['Java Swing', 'SQL'],
    github: 'https://github.com/esrutina/Ruya_Hotel_Reservation_System',
    image: null,
  },
  {
    title: 'RIO E-Commerce',
    description: 'A modern e-commerce platform with product browsing and shopping features.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    github: 'https://github.com/esrutina/rio-ecommerce',
    image: null,
  },
];

const inProgressProjects = [
  'Food Delivery Platform',
  'Property Management System',
  'Student Management System',
  'Clinic Management System',
  'Smart Task Manager',
  'Movie Ticket Booking System',
  'StudyDash',
];

export function Projects() {
  return (
    <section id="projects" className="relative py-20 bg-background text-foreground overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6 sm:px-12 md:px-16 lg:px-24 relative z-10">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16 space-y-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Projects
          </h2>
          <p className="text-xl md:text-2xl font-semibold text-muted-foreground">
            Things I've Built & What I'm Building
          </p>
        </motion.div>

        {/* Completed Projects */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-2xl font-semibold text-foreground mb-8 flex items-center gap-3">
            <FolderOpen className="text-blue-500" size={28} />
            Completed Projects
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {completedProjects.map((project, index) => (
              <motion.div
                key={project.title}
                className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.15, duration: 0.6, ease: 'easeOut' }}
                whileHover={{ y: -5 }}
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-cyan-400/0 group-hover:from-blue-600/10 group-hover:to-cyan-400/10 rounded-2xl blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100" />

                <div className="relative z-10">
                  {/* Image Placeholder */}
                  <div className="h-48 bg-muted/30 border-b border-border flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <FolderOpen className="mx-auto text-muted-foreground/50" size={40} />
                      <p className="text-sm text-muted-foreground/50">Project Preview</p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    {/* Title */}
                    <h4 className="text-xl font-semibold text-foreground group-hover:text-blue-500 transition-colors duration-300">
                      {project.title}
                    </h4>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technology Badges */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium rounded-full bg-muted/50 text-foreground border border-border hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3 pt-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/30 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all duration-300"
                      >
                        <GitBranch size={16} />
                        GitHub
                      </a>
                      <button
                        disabled
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl bg-muted/30 text-muted-foreground/50 border border-border/50 cursor-not-allowed opacity-60"
                      >
                        <ExternalLink size={16} />
                        Coming Soon
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Currently Working On */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-2xl font-semibold text-foreground mb-8 flex items-center gap-3">
            <Loader className="text-blue-500 animate-spin" size={24} style={{ animationDuration: '3s' }} />
            Currently Working On
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {inProgressProjects.map((project, index) => (
              <motion.div
                key={project}
                className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-5 hover:border-blue-500/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.5, ease: 'easeOut' }}
                whileHover={{ y: -3 }}
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-cyan-400/0 group-hover:from-blue-600/10 group-hover:to-cyan-400/10 rounded-2xl blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100" />

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-foreground group-hover:text-blue-500 transition-colors duration-300">
                    {project}
                  </span>
                  <motion.span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/30 whitespace-nowrap"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                    In Progress
                  </motion.span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}