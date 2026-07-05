import { motion } from 'framer-motion';
import { Users, Palette, Code2, BookOpen, Globe } from 'lucide-react';

const experiences = [
  {
    icon: Users,
    title: 'Collaborative Team Projects',
    description: 'Collaborate with classmates and peers to design and build software solutions from planning to implementation while practicing teamwork and communication.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Design clean, responsive, and user-friendly interfaces with a strong focus on usability and accessibility.',
  },
  {
    icon: Code2,
    title: 'Full-Stack Development',
    description: 'Develop complete applications by integrating frontend interfaces, backend logic, databases, and APIs.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    description: 'Continuously improve my skills by learning modern programming languages, frameworks, development tools, and software engineering best practices.',
  },
  {
    icon: Globe,
    title: 'Open Source Learning',
    description: 'Explore open-source projects and real-world codebases to understand professional development practices, architecture, and coding standards.',
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-20 bg-background text-foreground overflow-hidden">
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
            Experience
          </h2>
          <p className="text-xl md:text-2xl font-semibold text-muted-foreground">
            What I Do
          </p>
        </motion.div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.title}
              className={`group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 ${
                index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + index * 0.15, duration: 0.6, ease: 'easeOut' }}
              whileHover={{ y: -5 }}
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-cyan-400/0 group-hover:from-blue-600/10 group-hover:to-cyan-400/10 rounded-2xl blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100" />

              <div className="relative z-10 space-y-6">
                {/* Icon */}
                <div className="inline-flex p-3 bg-blue-500/10 rounded-xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                  <experience.icon size={28} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-foreground group-hover:text-blue-500 transition-colors duration-300">
                  {experience.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {experience.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
