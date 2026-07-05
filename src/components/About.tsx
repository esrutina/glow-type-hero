import { motion } from 'framer-motion';
import { Code, Lightbulb, Users, Target } from 'lucide-react';

const features = [
  {
    icon: Code,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable, and well-structured code.',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solver',
    description: 'Solving complex problems with logical and efficient solutions.',
  },
  {
    icon: Users,
    title: 'Team Player',
    description: 'Collaborating effectively and communicating clearly with others.',
  },
  {
    icon: Target,
    title: 'User Focused',
    description: 'Building intuitive, responsive, and user-friendly experiences.',
  },
];

export function About() {
  return (
    <section id="about" className="relative py-20 bg-background text-foreground overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6 sm:px-12 md:px-16 lg:px-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Text Content */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="space-y-2">
              <motion.h2
                className="text-4xl md:text-5xl font-bold tracking-tight text-foreground"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                About Me
              </motion.h2>
              <motion.p
                className="text-xl md:text-2xl font-semibold text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Who I Am
              </motion.p>
            </div>

            <motion.div
              className="space-y-4 text-muted-foreground leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <p>
                My name is Esrael Enyew. I am a third-year Software Engineering student at Woldia University with a passion for building modern web applications that solve real-world problems.
              </p>
              <p>
                I enjoy developing websites and software, creating intuitive user interfaces, solving challenging problems, and continuously learning new technologies to improve my skills.
              </p>
              <p>
                Through my academic projects and personal learning, I have gained experience in Java, HTML, CSS, JavaScript, PHP, MySQL, C++, and Python. I enjoy turning ideas into practical software solutions.
              </p>
              <p>
                I am currently looking for a software engineering internship where I can contribute, learn from experienced developers, and continue growing as a future Full Stack Engineer.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Feature Cards */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="group relative bg-card border border-border rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-cyan-400/0 group-hover:from-blue-600/10 group-hover:to-cyan-400/10 rounded-2xl blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100" />

                <div className="relative z-10 space-y-4">
                  <div className="inline-flex p-3 bg-blue-500/10 rounded-xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                    <feature.icon size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
