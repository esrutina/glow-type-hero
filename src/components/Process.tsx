import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Search, ClipboardList, Palette, Code2, TestTube, Rocket, RefreshCw } from 'lucide-react';

const processSteps = [
  {
    number: 1,
    icon: Search,
    title: 'Discover',
    description: 'Research user problems and understand the core need before starting any project.',
  },
  {
    number: 2,
    icon: ClipboardList,
    title: 'Plan',
    description: 'Gather complete requirements, define goals, and create a clear development plan.',
  },
  {
    number: 3,
    icon: Palette,
    title: 'Design',
    description: 'Design clean wireframes and intuitive UI/UX focused on user experience.',
  },
  {
    number: 4,
    icon: Code2,
    title: 'Develop',
    description: 'Build scalable, maintainable, and well-structured software using modern development practices.',
  },
  {
    number: 5,
    icon: TestTube,
    title: 'Test',
    description: 'Test features thoroughly, fix bugs, and ensure reliability and usability.',
  },
  {
    number: 6,
    icon: Rocket,
    title: 'Deploy',
    description: 'Prepare and deliver polished applications that are ready for real users.',
  },
  {
    number: 7,
    icon: RefreshCw,
    title: 'Improve',
    description: 'Continuously learn, gather feedback, optimize performance, and improve every project.',
  },
];

export function Process() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepRefs.current.forEach((ref, index) => {
      if (ref) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setActiveStep(index);
              }
            });
          },
          {
            threshold: 0.5,
            rootMargin: '-20% 0px -20% 0px',
          }
        );
        observer.observe(ref);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <section id="process" className="relative py-20 bg-background text-foreground overflow-hidden">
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
            My Process
          </h2>
          <p className="text-xl md:text-2xl font-semibold text-muted-foreground">
            How I Work
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Animated Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2">
            <motion.div
              className="w-full bg-gradient-to-b from-blue-500 to-cyan-400"
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          </div>

          {/* Process Steps */}
          <div className="space-y-12">
            {processSteps.map((step, index) => {
              const isLeft = index % 2 === 0;
              const isActive = activeStep === index;

              return (
                <motion.div
                  key={step.number}
                  ref={(el) => { stepRefs.current[index] = el; }}
                  className={`relative flex items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 -translate-x-1/2 z-20">
                    <motion.div
                      className={`w-full h-full rounded-full border-2 transition-all duration-500 ${
                        isActive
                          ? 'bg-blue-500 border-blue-500 scale-125 shadow-[0_0_20px_rgba(59,130,246,0.6)]'
                          : 'bg-card border-border'
                      }`}
                      animate={isActive ? { scale: [1, 1.2, 1] } : {}}
                      transition={{ duration: 1, repeat: isActive ? Infinity : 0 }}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className={`w-full md:w-[calc(50%-2rem)] ${
                      isLeft ? 'md:pr-8' : 'md:pl-8'
                    } pl-16 md:pl-0`}
                  >
                    <motion.div
                      className={`group relative bg-card/50 backdrop-blur-sm border rounded-2xl p-6 transition-all duration-300 ${
                        isActive
                          ? 'border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.2)]'
                          : 'border-border hover:border-blue-500/50'
                      }`}
                      whileHover={{ y: -5 }}
                    >
                      {/* Glow Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-cyan-400/0 group-hover:from-blue-600/10 group-hover:to-cyan-400/10 rounded-2xl blur-xl transition-all duration-500 opacity-0 group-hover:opacity-100" />

                      <div className="relative z-10 space-y-4">
                        {/* Number Badge */}
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-colors duration-300 ${
                              isActive
                                ? 'bg-blue-500 text-white'
                                : 'bg-muted/50 text-muted-foreground group-hover:bg-blue-500/10 group-hover:text-blue-500'
                            }`}
                          >
                            {step.number}
                          </span>
                          <div
                            className={`inline-flex p-2 rounded-xl transition-colors duration-300 ${
                              isActive
                                ? 'bg-blue-500 text-white'
                                : 'bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white'
                            }`}
                          >
                            <step.icon size={20} />
                          </div>
                        </div>

                        {/* Title */}
                        <h3
                          className={`text-xl font-semibold transition-colors duration-300 ${
                            isActive ? 'text-blue-500' : 'text-foreground group-hover:text-blue-500'
                          }`}
                        >
                          {step.title}
                        </h3>

                        {/* Description */}
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
