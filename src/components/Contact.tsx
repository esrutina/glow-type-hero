import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Camera, MessageCircle, Copy, ExternalLink, ArrowUp, Check } from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'esraelenyew@gmail.com',
    href: 'mailto:esraelenyew@gmail.com',
    isExternal: false,
    copyable: true,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+251 977 299 905',
    href: 'tel:+251977299905',
    isExternal: false,
    copyable: true,
  },
  {
    icon: Phone,
    label: 'Phone 2',
    value: '+251 986 750 960',
    href: 'tel:+251986750960',
    isExternal: false,
    copyable: true,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Addis Ababa, Ethiopia',
    href: null,
    isExternal: false,
    copyable: false,
  },
  {
    icon: MessageCircle,
    label: 'Telegram',
    value: '@esrutinas3',
    href: 'https://t.me/esrutinas3',
    isExternal: true,
    copyable: true,
  },
  {
    icon: Camera,
    label: 'Instagram',
    value: '@eshilutina',
    href: 'https://instagram.com/eshilutina',
    isExternal: true,
    copyable: true,
  },
];

const footerQuickLinks = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Why Me', href: '#why-work-with-me' },
];

export function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section id="contact" className="relative py-20 bg-background text-foreground overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px]" />

        <div className="container mx-auto px-6 sm:px-12 md:px-16 lg:px-24 relative z-10">
          {/* Section Title */}
          <motion.div
            className="text-center mb-16 space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Contact
            </h2>
            <p className="text-xl md:text-2xl font-semibold text-muted-foreground">
              Let's Connect &amp; Collaborate
            </p>
          </motion.div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side - Contact Information */}
            <motion.div
              className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 transition-all duration-300"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6, ease: 'easeOut' }}
            >
              <div className="relative z-10 space-y-6">
                {/* Intro Text */}
                <div className="space-y-3">
                  <p className="text-muted-foreground leading-relaxed">
                    Looking for software engineering internship opportunities and collaborations. Let's connect!
                  </p>
                </div>

                {/* Contact Items */}
                <div className="space-y-3">
                  {contactInfo.map((item, index) => (
                    <motion.div
                      key={item.label + item.value}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/30 transition-all duration-300 group/item"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + index * 0.08, duration: 0.5 }}
                    >
                      <div className="flex-shrink-0 p-2 bg-blue-500/10 rounded-lg text-blue-500 group-hover/item:bg-blue-500 group-hover/item:text-white transition-colors duration-300">
                        <item.icon size={18} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.isExternal ? '_blank' : undefined}
                            rel={item.isExternal ? 'noopener noreferrer' : undefined}
                            className="text-sm font-medium text-foreground hover:text-blue-500 transition-colors duration-300 truncate"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-foreground truncate">{item.value}</p>
                        )}
                      </div>
                      {/* External link and Copy to clipboard buttons */}
                      {(item.copyable || item.isExternal) && (
                        <div className="flex items-center gap-1 flex-shrink-0">
                          {item.isExternal && (
                            <a
                              href={item.href!}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg text-muted-foreground hover:text-blue-500 hover:bg-blue-500/10 transition-all duration-300"
                              title="Open in new tab"
                            >
                              <ExternalLink size={16} />
                            </a>
                          )}
                          {item.copyable && (
                            <button
                              onClick={() => handleCopy(item.value, index)}
                              className="p-2 rounded-lg text-muted-foreground hover:text-blue-500 hover:bg-blue-500/10 transition-all duration-300"
                              title="Copy to clipboard"
                            >
                              {copiedIndex === index ? (
                                <Check size={16} className="text-green-500" />
                              ) : (
                                <Copy size={16} />
                              )}
                            </button>
                          )}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Side - Contact Form */}
            <motion.div
              className="relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 transition-all duration-300"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
            >
              <div className="relative z-10">
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Full Name Field */}
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-foreground mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-muted/30 border-2 border-border transition-all duration-300 outline-none text-foreground placeholder:text-muted-foreground focus:border-blue-500 focus:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:border-blue-500/50"
                      required
                    />
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-muted/30 border-2 border-border transition-all duration-300 outline-none text-foreground placeholder:text-muted-foreground focus:border-blue-500 focus:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:border-blue-500/50"
                      required
                    />
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      className="w-full px-4 py-3 rounded-xl bg-muted/30 border-2 border-border transition-all duration-300 outline-none text-foreground placeholder:text-muted-foreground focus:border-blue-500 focus:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:border-blue-500/50"
                      required
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or opportunities..."
                      rows={6}
                      className="w-full px-4 py-3 rounded-xl bg-muted/30 border-2 border-border transition-all duration-300 outline-none text-foreground placeholder:text-muted-foreground resize-none focus:border-blue-500 focus:shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:border-blue-500/50"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 hover:shadow-[0_0_25px_rgba(59,130,246,0.5)] transition-all duration-300"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Send size={18} />
                    Send Message
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="relative bg-card/30 backdrop-blur-sm border-t border-border overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-600/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-blue-600/5 rounded-full blur-[100px]" />

        <div className="container mx-auto px-6 sm:px-12 md:px-16 lg:px-24 relative z-10">
          {/* Footer Main Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-14">
            {/* Branding Column */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-2xl font-bold text-foreground">Esrael.</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Software Engineering Student at Woldia University. Passionate about building modern web applications that solve real-world problems.
              </p>
            </motion.div>

            {/* Contact Column */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <h4 className="text-lg font-semibold text-foreground">Contact</h4>
              <div className="space-y-3">
                <a href="mailto:esraelenyew@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-blue-500 transition-colors duration-300">
                  <Mail size={14} className="text-blue-500/70 flex-shrink-0" />
                  esraelenyew@gmail.com
                </a>
                <a href="tel:+251977299905" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-blue-500 transition-colors duration-300">
                  <Phone size={14} className="text-blue-500/70 flex-shrink-0" />
                  +251 977 299 905
                </a>
                <a href="https://t.me/esrutinas3" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-blue-500 transition-colors duration-300">
                  <MessageCircle size={14} className="text-blue-500/70 flex-shrink-0" />
                  @esrutinas3
                </a>
                <a href="https://instagram.com/eshilutina" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-blue-500 transition-colors duration-300">
                  <Camera size={14} className="text-blue-500/70 flex-shrink-0" />
                  @eshilutina
                </a>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin size={14} className="text-blue-500/70 flex-shrink-0" />
                  Addis Ababa, Ethiopia
                </div>
              </div>
            </motion.div>

            {/* Quick Links Column */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
              <div className="space-y-2">
                {footerQuickLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block text-sm text-muted-foreground hover:text-blue-500 transition-colors duration-300 hover:translate-x-1 transform"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-border py-8">
            {/* Closing Statement */}
            <motion.div
              className="text-center mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
                Thank you for visiting my portfolio. I'm always excited to connect, collaborate, and explore new opportunities.
              </p>
            </motion.div>

            {/* Copyright and Back to Top */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-muted-foreground text-center sm:text-left">
                Designed and Developed by Esrael Enyew · Software Engineering Student · © 2026
              </p>
              <motion.button
                onClick={scrollToTop}
                className="flex-shrink-0 p-3 rounded-full bg-blue-600/10 text-blue-500 hover:bg-blue-600 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                title="Back to Top"
              >
                <ArrowUp size={18} />
              </motion.button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
