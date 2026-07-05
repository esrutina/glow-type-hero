import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, BookOpen, Award, ExternalLink, X, Download, Eye, FileText, AlertCircle } from 'lucide-react';

const learningTracks = [
  'UI/UX & Product Design',
  'AI Essentials',
  'Website & AI Agent Development',
  'Digital Marketing',
  'Blockchain & Web3 Development',
  'Data Analysis',
];

const certificates = [
  {
    name: 'Android Developer Fundamentals',
    path: '/documents/certificates/Android_Developer_Fundamentals.pdf',
    code: 'E5RXCKM3',
  },
  {
    name: 'Programming Fundamentals',
    path: '/documents/certificates/Programming_Fundamentals.pdf',
    code: '66FW6DGJ',
  },
  {
    name: 'Artificial Intelligence Fundamentals',
    path: '/documents/certificates/Artificial_Intelligence_Fundamentals.pdf',
    code: '2XQADUKQ',
  },
  {
    name: 'Full Stack Development',
    path: '/documents/certificates/Full_Stack_Development.pdf',
    code: '',
  },
];

export function Education() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [availableCerts, setAvailableCerts] = useState<typeof certificates>([]);
  const [checkedCerts, setCheckedCerts] = useState(false);

  useEffect(() => {
    const checkCerts = async () => {
      const available = [];
      for (const cert of certificates) {
        try {
          const response = await fetch(cert.path, { method: 'HEAD' });
          if (response.ok) {
            available.push(cert);
          }
        } catch {
          // File not available
        }
      }
      setAvailableCerts(available);
      setCheckedCerts(true);
    };
    checkCerts();
  }, []);

  const handleViewCertificate = (path: string) => {
    window.open(path, '_blank');
  };

  const handleDownloadAll = () => {
    availableCerts.forEach((cert, index) => {
      setTimeout(() => {
        const link = document.createElement('a');
        link.href = cert.path;
        link.download = `${cert.name}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, index * 500);
    });
  };

  return (
    <section id="education" className="relative py-20 bg-background text-foreground overflow-hidden">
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
            Education
          </h2>
          <p className="text-xl md:text-2xl font-semibold text-muted-foreground">
            Academic Background
          </p>
        </motion.div>

        {/* Education Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Woldia University Card */}
          <motion.div
            className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6, ease: 'easeOut' }}
            whileHover={{ y: -5 }}
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-cyan-400/0 group-hover:from-blue-600/10 group-hover:to-cyan-400/10 rounded-2xl blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100" />

            <div className="relative z-10 space-y-6">
              {/* Icon */}
              <div className="inline-flex p-3 bg-blue-500/10 rounded-xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                <GraduationCap size={28} />
              </div>

              {/* University Name */}
              <h3 className="text-2xl font-bold text-foreground group-hover:text-blue-500 transition-colors duration-300">
                Woldia University
              </h3>

              {/* Degree */}
              <p className="text-lg font-medium text-foreground">
                Bachelor of Software Engineering
              </p>

              {/* Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Current Status</p>
                  <p className="text-sm font-semibold text-foreground">Third Year</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Program Duration</p>
                  <p className="text-sm font-semibold text-foreground">Five-Year Program</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Expected Graduation</p>
                  <p className="text-sm font-semibold text-foreground">2028 (Gregorian)</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Ethiopian Calendar</p>
                  <p className="text-sm font-semibold text-foreground">2020 E.C.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Professional Learning - Ayrese Card */}
          <motion.div
            className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6, ease: 'easeOut' }}
            whileHover={{ y: -5 }}
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-cyan-400/0 group-hover:from-blue-600/10 group-hover:to-cyan-400/10 rounded-2xl blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100" />

            <div className="relative z-10 space-y-6">
              {/* Icon */}
              <div className="inline-flex p-3 bg-blue-500/10 rounded-xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                <BookOpen size={28} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-foreground group-hover:text-blue-500 transition-colors duration-300">
                Currently Learning
              </h3>

              {/* Bootcamp Info */}
              <div className="space-y-1">
                <p className="text-base font-medium text-foreground">
                  Ayrese 6-Skill Tech Accelerator Bootcamp
                </p>
                <p className="text-sm text-muted-foreground">2026</p>
              </div>

              {/* Learning Track Badges */}
              <div className="flex flex-wrap gap-3">
                {learningTracks.map((track, index) => (
                  <motion.span
                    key={track}
                    className="px-4 py-2 text-sm font-medium rounded-full bg-muted/50 text-foreground border border-border hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300 cursor-default"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1, type: 'spring', stiffness: 400, damping: 17 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {track}
                  </motion.span>
                ))}
              </div>

              {/* Certificate Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-600 dark:text-yellow-400 text-sm font-medium">
                <Award size={16} />
                Certificate: Coming Soon
              </div>
            </div>
          </motion.div>
        </div>

        {/* Udacity Card - Interactive */}
        <motion.div
          className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 mt-8 cursor-pointer"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6, ease: 'easeOut' }}
          whileHover={{ y: -5 }}
          onClick={() => setIsModalOpen(true)}
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-cyan-400/0 group-hover:from-blue-600/10 group-hover:to-cyan-400/10 rounded-2xl blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100" />

          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-5">
              {/* Icon */}
              <div className="inline-flex p-3 bg-blue-500/10 rounded-xl text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300 shrink-0">
                <Award size={28} />
              </div>

              <div className="space-y-2">
                {/* Title */}
                <h3 className="text-xl font-semibold text-foreground group-hover:text-blue-500 transition-colors duration-300">
                  Udacity
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm">
                  4 Professional Certificates — Click to view
                </p>
              </div>
            </div>

            {/* View Certificates Button */}
            <motion.button
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300 shrink-0"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={(e) => {
                e.stopPropagation();
                setIsModalOpen(true);
              }}
            >
              <ExternalLink size={16} />
              View Certificates
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Certificates Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />

            {/* Modal Content */}
            <motion.div
              className="relative w-full max-w-lg bg-card/95 backdrop-blur-xl border border-border rounded-2xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[85vh]"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors duration-200"
              >
                <X size={20} />
              </button>

              {/* Modal Header */}
              <div className="space-y-2 mb-6 pr-8">
                <div className="inline-flex p-3 bg-blue-500/10 rounded-xl text-blue-500 mb-2">
                  <Award size={24} />
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Udacity Certificates
                </h3>
                <p className="text-muted-foreground text-sm">
                  4 Professional Certificates
                </p>
              </div>

              {/* Certificate List */}
              <div className="space-y-3 mb-6">
                {!checkedCerts ? (
                  // Loading state
                  <div className="text-center py-8">
                    <div className="inline-flex items-center gap-2 text-muted-foreground">
                      <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                      Checking certificates...
                    </div>
                  </div>
                ) : availableCerts.length === 0 ? (
                  // No certificates available
                  <div className="text-center py-8 space-y-3">
                    <div className="inline-flex p-3 bg-yellow-500/10 rounded-xl text-yellow-500 mx-auto">
                      <AlertCircle size={24} />
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Certificate files are not available yet. Please check back later.
                    </p>
                  </div>
                ) : (
                  availableCerts.map((cert, index) => (
                    <motion.div
                      key={cert.name}
                      className="group/cert flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border hover:border-blue-500/50 hover:bg-blue-500/5 transition-all duration-300"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500 shrink-0">
                          <FileText size={18} />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-foreground text-sm truncate">
                            {cert.name}
                          </p>
                          {cert.code && (
                            <p className="text-xs text-muted-foreground">
                              Code: {cert.code}
                            </p>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => handleViewCertificate(cert.path)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/10 text-blue-500 text-xs font-medium hover:bg-blue-600 hover:text-white transition-all duration-200 shrink-0 ml-3"
                      >
                        <Eye size={14} />
                        View
                      </button>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Download All Button */}
              {checkedCerts && availableCerts.length > 0 && (
                <motion.button
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleDownloadAll}
                >
                  <Download size={16} />
                  Download All Certificates
                </motion.button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
