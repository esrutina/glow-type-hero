import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { MapPin, Briefcase, GraduationCap, Mail, Send } from 'lucide-react';
import { Button } from './ui/button';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background text-foreground pt-20">
      {/* Background Decorations */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
      
      <div className="container mx-auto px-6 sm:px-12 md:px-16 lg:px-24 py-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Image Card */}
          <motion.div 
            className="flex justify-center order-2 lg:order-1"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative group">
              {/* Outer Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              
              <motion.div
                className="relative bg-card border border-border rounded-3xl p-3 shadow-2xl backdrop-blur-sm"
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 6,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
              >
                <div className="relative aspect-[4/5] w-64 sm:w-80 md:w-96 overflow-hidden rounded-2xl border border-border">
                  <img
                    src="https://storage.googleapis.com/dala-prod-public-storage/attachments/6ec51f30-e0d8-4842-9810-861b6bd2bc05/1783184124104_esru.jpg"
                    alt="Esrael Enyew"
                    className="w-full h-full object-cover object-top transition duration-500 group-hover:scale-110"
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column - Text Content */}
          <motion.div 
            className="text-left order-1 lg:order-2 space-y-8"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="space-y-4">
              <motion.p 
                className="text-blue-500 font-medium tracking-wider uppercase text-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Hello, I'm
              </motion.p>
              
              <motion.h1 
                className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Esrael Enyew
              </motion.h1>
              
              <motion.div 
                className="text-2xl md:text-3xl font-semibold text-muted-foreground min-h-[40px]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <TypeAnimation
                  sequence={[
                    'Software Engineering Student',
                    2000,
                    'Future Full Stack Engineer',
                    2000,
                    'UI/UX Enthusiast',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400"
                />
              </motion.div>
            </div>

            <motion.div 
              className="space-y-4 text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center space-x-3 group cursor-default">
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                  <MapPin size={18} />
                </div>
                <span className="group-hover:text-foreground transition-colors">Addis Ababa, Ethiopia</span>
              </div>
              
              <div className="flex items-center space-x-3 group cursor-default">
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                  <Briefcase size={18} />
                </div>
                <span className="group-hover:text-foreground transition-colors">3rd Year Software Engineering Student</span>
              </div>
              
              <div className="flex items-center space-x-3 group cursor-default">
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                  <GraduationCap size={18} />
                </div>
                <span className="group-hover:text-foreground transition-colors">Woldia University</span>
              </div>
            </motion.div>

            <motion.div 
              className="flex flex-wrap gap-4 pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all hover:scale-105">
                Hire Me
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-muted text-foreground px-8 rounded-full transition-all hover:scale-105">
                View My Projects
              </Button>
            </motion.div>

            <motion.div 
              className="flex items-center space-x-6 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <a href="https://github.com/esrutina" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-blue-500 transition-all hover:scale-125 transform">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
              <a href="mailto:esraelenyew@gmail.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-blue-500 transition-all hover:scale-125 transform">
                <Mail size={24} />
              </a>
              <a href="https://t.me/esrutinas3" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-blue-500 transition-all hover:scale-125 transform">
                <Send size={24} />
              </a>
              <a href="https://instagram.com/eshilutina" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-blue-500 transition-all hover:scale-125 transform">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
