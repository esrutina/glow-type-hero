import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Handshake, Heart, Shield, ArrowRight, Download } from 'lucide-react';

const reasons = [
  {
    icon: Handshake,
    title: 'Collaborative',
    description:
      'I enjoy working with teams, sharing ideas, and contributing to projects from planning to completion. I believe great software is built through collaboration, communication, and continuous learning.',
  },
  {
    icon: Heart,
    title: 'Passionate',
    description:
      'I genuinely enjoy coding, learning modern technologies, and building software that solves real-world problems. Every project is an opportunity to grow and improve my skills.',
  },
  {
    icon: Shield,
    title: 'Trustworthy',
    description:
      'I strive to write reliable, maintainable code and be someone teammates and employers can depend on. Integrity, responsibility, and professionalism guide my work.',
  },
];

export function WhyWorkWithMe() {
  const [cvAvailable, setCvAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    const checkCV = async () => {
      try {
        const response = await fetch('/documents/Esrael_Enyew_CV.pdf', { method: 'HEAD' });
        setCvAvailable(response.ok);
      } catch {
        setCvAvailable(false);
      }
    };
    checkCV();
  }, []);

  const handleHireMe = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadCV = () => {
    if (cvAvailable === false) return;
    const link = document.createElement('a');
    link.href = '/documents/Esrael_Enyew_CV.pdf';
    link.download = 'Esrael_Enyew_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="why-work-with-me" className="relative py-20 bg-background text-foreground overflow-hidden">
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
            Why Work With Me
          </h2>
          <p className="text-xl md:text-2xl font-semibold text-muted-foreground">
            What Drives Me
          </p>
        </motion.div>

        {/* Three Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300"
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
                  <reason.icon size={28} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-foreground group-hover:text-blue-500 transition-colors duration-300">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Card */}
        <motion.div
          className="group relative rounded-2xl p-8 md:p-12 overflow-hidden border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
        >
          {/* Blue Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-blue-500/5 to-cyan-400/10 dark:from-blue-600/15 dark:via-blue-500/8 dark:to-cyan-400/15" />
          <div className="absolute inset-0 bg-card/30 backdrop-blur-sm" />

          {/* Glow Effect on Hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-cyan-400/0 group-hover:from-blue-600/10 group-hover:to-cyan-400/10 rounded-2xl blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100" />

          <div className="relative z-10 text-center space-y-6 max-w-3xl mx-auto">
            {/* Title */}
            <div className="space-y-2">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                Open to Opportunities
              </h3>
              <p className="text-xl md:text-2xl font-semibold text-blue-500">
                Let's Build Something Meaningful Together
              </p>
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              I am currently seeking a Software Engineering Internship where I can contribute to real-world projects, learn from experienced developers, collaborate with talented teams, and continue growing as a software engineer.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <motion.button
                onClick={handleHireMe}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] transition-all duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Hire Me for an Internship
                <ArrowRight size={18} />
              </motion.button>

              <motion.button
                onClick={handleDownloadCV}
                className={`inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 font-semibold transition-all duration-300 ${
                  cvAvailable === false
                    ? 'border-gray-500/30 text-gray-500 cursor-not-allowed opacity-50'
                    : 'border-blue-500/50 text-blue-500 hover:bg-blue-500/10 hover:border-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                }`}
                whileHover={cvAvailable !== false ? { scale: 1.03 } : {}}
                whileTap={cvAvailable !== false ? { scale: 0.97 } : {}}
              >
                <Download size={18} />
                {cvAvailable === false ? 'CV Not Available' : 'Download My CV'}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
