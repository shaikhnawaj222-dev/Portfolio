import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Mail, MapPin, Phone, Send, Check, Copy, Github, Linkedin, Instagram } from 'lucide-react';
import Magnetic from '../components/Magnetic';

export default function Contact() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  const myEmail = 'shaikhnawaj222@gmail.com';

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(myEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${myEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setIsSuccess(false), 5000); // Reset success after 5s
      } else {
        alert("Failed to send message. Please contact via email directly.");
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      alert("An error occurred. Please contact via email directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-24 relative overflow-hidden"
    >
      {/* Background soft glowing lights */}
      <div className="absolute bottom-[10%] -left-25 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[20%] -right-25 w-80 h-80 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 z-10 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-space text-xs font-bold tracking-[0.25em] text-blue-600 dark:text-cyan-400 uppercase mb-3">
            07 . GET IN TOUCH
          </h2>
          <h3 className="font-space text-3xl sm:text-4xl font-bold tracking-tight text-text-light dark:text-text-dark">
            Connect & Collaborate
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          {/* Left Column: Direct Info Details */}
          <div className="lg:col-span-5 flex flex-col">
            <h4 className="font-space font-bold text-xl text-text-light dark:text-text-dark mb-4">
              Let's craft something premium together.
            </h4>
            <p className="font-space text-xs md:text-sm text-secondary-light dark:text-secondary-dark leading-relaxed mb-8">
              I am open to MERN Stack and React.js Frontend roles in Silicon
              Valley or Remote settings. Whether you want to discuss codebase
              architectures, review my hackathon contributions, or just schedule
              an interview—feel free to drop a message.
            </p>

            <div className="flex flex-col gap-5 mb-10">
              {/* Location Metric */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 border border-border-light dark:border-border-dark flex items-center justify-center text-blue-600 dark:text-cyan-400">
                  <MapPin size={18} />
                </div>
                <div>
                  <h5 className="font-space font-bold text-[10px] tracking-widest text-secondary-light dark:text-secondary-dark uppercase">
                    Location
                  </h5>
                  <p className="font-space text-sm font-semibold text-text-light dark:text-text-dark mt-0.5">
                    Dharangaon, Maharashtra, India
                  </p>
                </div>
              </motion.div>

              {/* Phone Metric */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 border border-border-light dark:border-border-dark flex items-center justify-center text-blue-600 dark:text-cyan-400">
                  <Phone size={18} />
                </div>
                <div>
                  <h5 className="font-space font-bold text-[10px] tracking-widest text-secondary-light dark:text-secondary-dark uppercase">
                    Phone Number
                  </h5>
                  <p className="font-space text-sm font-semibold text-text-light dark:text-text-dark mt-0.5">
                    +91 9767479692
                  </p>
                </div>
              </motion.div>

              {/* Email Address with Copy action */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-900 border border-border-light dark:border-border-dark flex items-center justify-center text-blue-600 dark:text-cyan-400">
                  <Mail size={18} />
                </div>
                <div className="flex-grow">
                  <h5 className="font-space font-bold text-[10px] tracking-widest text-secondary-light dark:text-secondary-dark uppercase">
                    Email Address
                  </h5>
                  <div className="flex items-center gap-2 mt-0.5">
                    <p className="font-space text-sm font-semibold text-text-light dark:text-text-dark break-all">
                      {myEmail}
                    </p>

                    {/* Copy action trigger */}
                    <Magnetic range={25}>
                      <button
                        onClick={handleCopyEmail}
                        className="p-1.5 rounded-lg border border-border-light dark:border-border-dark text-secondary-light hover:text-blue-600 dark:hover:text-cyan-400 bg-slate-50/50 dark:bg-slate-900/50 transition-colors relative cursor-pointer"
                        title="Copy Email"
                      >
                        {copied ? (
                          <Check size={14} className="text-green-500" />
                        ) : (
                          <Copy size={14} />
                        )}

                        {/* Copied tooltip overlay */}
                        <AnimatePresence>
                          {copied && (
                            <motion.span
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: -25 }}
                              exit={{ opacity: 0 }}
                              className="absolute left-1/2 -translate-x-1/2 bg-slate-950 text-white font-space text-[9px] font-bold py-1 px-2 rounded tracking-widest uppercase pointer-events-none"
                            >
                              Copied!
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                    </Magnetic>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Social channels */}
            <div className="flex items-center gap-4">
              {[
                {
                  icon: <Github size={18} />,
                  url: "https://github.com/shaikhnawaj222-dev",
                },
                {
                  icon: <Linkedin size={18} />,
                  url: "https://www.linkedin.com/in/nawaz-shaikh-ba75ab412",
                },
                { icon: <Instagram size={18} />, url: "https://instagram.com" },
              ].map((social, idx) => (
                <Magnetic key={idx} range={30}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl border border-border-light dark:border-border-dark flex items-center justify-center text-secondary-light dark:text-secondary-dark hover:text-blue-600 dark:hover:text-cyan-400 bg-slate-50/50 dark:bg-slate-900/50 transition-all duration-300"
                  >
                    {social.icon}
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>

          {/* Right Column: Glassmorphism Contact Form */}
          <div className="lg:col-span-7 w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              whileHover={{
                rotateX: 2.5,
                rotateY: -2.5,
                transition: { duration: 0.3 },
              }}
              style={{ transformStyle: "preserve-3d", perspective: 1500 }}
              className="glass-premium rounded-3xl p-6 md:p-8 border border-border-light dark:border-border-dark relative overflow-hidden min-h-105 flex flex-col justify-center"
            >
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    {/* Row: Name and Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name input */}
                      <div className="flex flex-col text-left">
                        <label className="font-space text-[10px] font-bold tracking-widest text-secondary-light dark:text-secondary-dark uppercase mb-1.5 pl-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-white/20 dark:bg-bg-dark/30 focus:outline-none focus:border-blue-600 dark:focus:border-cyan-400 text-text-light dark:text-text-dark font-space text-xs tracking-wider transition-colors"
                          placeholder="John Doe"
                        />
                        {errors.name && (
                          <span className="text-[10px] font-space font-bold text-red-500 mt-1 pl-1">
                            {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Email input */}
                      <div className="flex flex-col text-left">
                        <label className="font-space text-[10px] font-bold tracking-widest text-secondary-light dark:text-secondary-dark uppercase mb-1.5 pl-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-white/20 dark:bg-bg-dark/30 focus:outline-none focus:border-blue-600 dark:focus:border-cyan-400 text-text-light dark:text-text-dark font-space text-xs tracking-wider transition-colors"
                          placeholder="example@domain.com"
                        />
                        {errors.email && (
                          <span className="text-[10px] font-space font-bold text-red-500 mt-1 pl-1">
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Subject input */}
                    <div className="flex flex-col text-left">
                      <label className="font-space text-[10px] font-bold tracking-widest text-secondary-light dark:text-secondary-dark uppercase mb-1.5 pl-1">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-white/20 dark:bg-bg-dark/30 focus:outline-none focus:border-blue-600 dark:focus:border-cyan-400 text-text-light dark:text-text-dark font-space text-xs tracking-wider transition-colors"
                        placeholder="MERN Stack Developer Opening"
                      />
                      {errors.subject && (
                        <span className="text-[10px] font-space font-bold text-red-500 mt-1 pl-1">
                          {errors.subject}
                        </span>
                      )}
                    </div>

                    {/* Message input */}
                    <div className="flex flex-col text-left">
                      <label className="font-space text-[10px] font-bold tracking-widest text-secondary-light dark:text-secondary-dark uppercase mb-1.5 pl-1">
                        Message Content
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows="5"
                        className="w-full px-4 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-white/20 dark:bg-bg-dark/30 focus:outline-none focus:border-blue-600 dark:focus:border-cyan-400 text-text-light dark:text-text-dark font-space text-xs tracking-wider transition-colors resize-none"
                        placeholder="Hi Nawaz, I reviewed your project details..."
                      />
                      {errors.message && (
                        <span className="text-[10px] font-space font-bold text-red-500 mt-1 pl-1">
                          {errors.message}
                        </span>
                      )}
                    </div>

                    {/* Submit action */}
                    <Magnetic range={30}>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-fit flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 dark:bg-cyan-400 text-white dark:text-bg-dark font-space font-bold text-xs tracking-wider shadow-md hover:scale-105 active:scale-95 disabled:opacity-50 transition-all cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>SENDING MESSAGE...</>
                        ) : (
                          <>
                            SEND MESSAGE <Send size={13} />
                          </>
                        )}
                      </button>
                    </Magnetic>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center text-center px-4"
                  >
                    {/* Animated Check Ring */}
                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-950/30 border border-green-500/20 text-green-500 flex items-center justify-center mb-6">
                      <Check size={32} className="animate-bounce" />
                    </div>

                    <h4 className="font-space font-bold text-lg text-text-light dark:text-text-dark mb-2">
                      Message Dispatched!
                    </h4>
                    <p className="font-space text-xs md:text-sm text-secondary-light dark:text-secondary-dark max-w-sm leading-relaxed">
                      Thank you for reaching out! Your message to Nawaz has been
                      successfully logged. He will get back to you within 24
                      hours.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
