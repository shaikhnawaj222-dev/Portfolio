/* eslint-disable react-hooks/purity */
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, User } from "lucide-react";
import { FaRobot } from "react-icons/fa";

import Magnetic from "./Magnetic";

const initialMessages = [
  {
    id: 1,
    sender: "bot",
    text: "Greetings! I am Nawaz's AI Portfolio Assistant. I can provide details regarding his availability, MERN stack skills, key projects, and contact info. How can I assist you today?",
    time: "Just now",
  },
];

const quickReplies = [
  { label: "💼 Availability & Location", id: "relocate" },
  { label: "💻 Technical Stack", id: "stack" },
  { label: "🚀 Key Projects", id: "projects" },
  { label: "📄 Get Resume PDF", id: "resume" },
  { label: "📞 Direct Contact Details", id: "interview" },
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Listen for global open event to make it accessible from any section
  useEffect(() => {
    const handleOpenChat = () => setIsOpen(true);
    window.addEventListener("open-chatbot", handleOpenChat);
    return () => window.removeEventListener("open-chatbot", handleOpenChat);
  }, []);

  // Auto scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: "user",
      text: textToSend,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsTyping(true);

    // Simulate bot typing response
    setTimeout(() => {
      setIsTyping(false);
      const botResponse = getBotResponse(textToSend);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: botResponse,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }, 900);
  };

  const getBotResponse = (input) => {
    const query = input.toLowerCase();

    if (
      query.includes("relocate") ||
      query.includes("remote") ||
      query.includes("location") ||
      query.includes("where")
    ) {
      return "Nawaz is based in Dharangaon, Maharashtra, India. He is fully available for global remote roles and is ready to relocate to major Indian tech hubs like Pune, Mumbai, Bangalore, Hyderabad, or Noida.";
    }
    if (
      query.includes("stack") ||
      query.includes("skills") ||
      query.includes("tech") ||
      query.includes("languages") ||
      query.includes("mern")
    ) {
      return "His core stack revolves around the MERN environment: React.js, Node.js, Express.js, MongoDB, TypeScript, Tailwind CSS, and Git. He also builds integration layers for REST and AI APIs.";
    }
    if (
      query.includes("project") ||
      query.includes("portfolio") ||
      query.includes("work") ||
      query.includes("KrishiKalyan")
    ) {
      return "Key technical showcases: KrishiKalyan (a MERN + AI agricultural portal for disease diagnosis), CampusConnect (a KBCNMU academic resources hub), and MedicAlert dashboards. Feel free to inspect them in the Projects catalog above!";
    }
    if (
      query.includes("resume") ||
      query.includes("cv") ||
      query.includes("pdf")
    ) {
      return "You can download Nawaz's resume PDF directly by clicking the dashed 'Resume' button in the Hero section of this page, or download it from the top navigation bar.";
    }
    if (
      query.includes("interview") ||
      query.includes("contact") ||
      query.includes("email") ||
      query.includes("phone") ||
      query.includes("call")
    ) {
      return "Nawaz would love to connect! You can reach him directly at +91 9767479692 (Phone/WhatsApp) or via email at shaikhnawaj222@gmail.com. You can also drop your details in the Contact Form below.";
    }
    if (
      query.includes("hello") ||
      query.includes("hi") ||
      query.includes("hey") ||
      query.includes("greetings")
    ) {
      return "Hello! I am ready to answer any questions you have about Nawaz's skills, qualifications, or availability. What would you like to know?";
    }

    return "That's a great question! As his digital AI twin, I recommend contacting Nawaz directly at +91 9767479692 or shaikhnawaj222@gmail.com to discuss this in detail.";
  };

  const handleQuickReplyClick = (reply) => {
    // Add user message matching clicked option
    const userMsg = {
      id: Date.now(),
      sender: "user",
      text: reply.label,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let botResponse = "";
      if (reply.id === "relocate")
        botResponse =
          "Nawaz is based in Dharangaon, Maharashtra, India. He is fully prepared to relocate to primary tech hubs (Pune, Mumbai, Bangalore, Hyderabad) and is available for remote opportunities.";
      if (reply.id === "stack")
        botResponse =
          "He specializes in modern full-stack development, primarily using React.js, Node.js, Express.js, MongoDB, TypeScript, and Tailwind CSS.";
      if (reply.id === "projects")
        botResponse =
          "Featured projects include KrishiKalyan (an agricultural e-commerce portal with AI diagnosis models) and CampusConnect (a shared educational resource hub).";
      if (reply.id === "resume")
        botResponse =
          "Nawaz's resume is available for download in the Hero section, or you can request one directly via email.";
      if (reply.id === "interview")
        botResponse =
          "He is active for interviews! You can contact him at +91 9767479692 or email shaikhnawaj222@gmail.com to schedule a conversation.";

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: botResponse,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }, 850);
  };

  return (
    <>
      {/* Floating Chatbot Toggle Button */}
      <div className="fixed bottom-6 right-6 z-9999">
        <Magnetic range={35}>
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="w-12 h-12 rounded-full bg-linear-to-tr from-blue-600 via-indigo-600 to-cyan-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 dark:shadow-indigo-500/20 hover:scale-110 active:scale-95 transition-all cursor-pointer relative group"
            aria-label="Toggle Assistant"
          >
            {isOpen ? <X size={20} /> : <FaRobot size={20} />}

            {/* Active/Online pulse indicator beacon when closed */}
            {!isOpen && (
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-[#080d24] rounded-full">
                <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75" />
              </span>
            )}

            {/* Hover tooltip */}
            <span className="absolute right-14 bg-slate-950/90 text-white text-[9px] font-bold py-1 px-2.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity tracking-widest uppercase pointer-events-none whitespace-nowrap border border-white/10 backdrop-blur-md">
              AI Assistant
            </span>
          </button>
        </Magnetic>
      </div>

      {/* Chatbot Window Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-20 right-4 left-4 sm:left-auto sm:right-6 sm:bottom-24 z-9999 sm:w-96 h-112.5 sm:h-125 rounded-3xl glass-premium border border-border-light dark:border-border-dark shadow-2xl flex flex-col overflow-hidden text-left"
          >
            {/* Header branding */}
            <div className="p-4 border-b border-border-light dark:border-border-dark flex items-center justify-between bg-blue-50/20 dark:bg-slate-900/20 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-blue-500 to-cyan-400 text-white flex items-center justify-center shadow-md">
                  <FaRobot size={18} />
                </div>
                <div>
                  <h4 className="font-space font-bold text-xs md:text-sm text-text-light dark:text-text-dark">
                    Nawaz AI Assistant
                  </h4>
                  <p className="font-space text-[9px] font-bold text-green-500 flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    Online • Interactive Twin
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-secondary-light dark:text-secondary-dark hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages Scroll Area */}
            <div className="grow p-4 overflow-y-auto no-scrollbar space-y-4 flex flex-col bg-slate-50/20 dark:bg-slate-950/10">
              {messages.map((msg) => {
                const isBot = msg.sender === "bot";

                return (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2 max-w-[85%] ${isBot ? "self-start" : "self-end flex-row-reverse"}`}
                  >
                    {/* Message sender avatar bubble */}
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                        isBot
                          ? "bg-linear-to-tr from-blue-500 to-cyan-400 text-white"
                          : "bg-linear-to-tr from-blue-600 to-indigo-600 text-white"
                      }`}
                    >
                      {isBot ? <FaRobot size={11} /> : <User size={11} />}
                    </div>

                    {/* Text Container bubble */}
                    <div
                      className={`rounded-2xl p-3.5 text-xs font-space leading-relaxed shadow-sm transform-gpu will-change-transform ${
                        isBot
                          ? "glass-premium border border-border-light dark:border-border-dark text-text-light dark:text-text-dark rounded-bl-none"
                          : "bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-br-none"
                      }`}
                    >
                      {msg.text}
                      <span
                        className={`block text-[8px] mt-2 text-right font-semibold ${isBot ? "text-slate-400" : "text-blue-200"}`}
                      >
                        {msg.time}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Bot Typing Indicator */}
              {isTyping && (
                <div className="flex items-end gap-2 self-start max-w-[85%]">
                  <div className="w-6 h-6 rounded-full bg-linear-to-tr from-blue-500 to-cyan-400 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <FaRobot size={11} />
                  </div>
                  <div className="rounded-2xl rounded-bl-none p-3.5 glass-premium border border-border-light dark:border-border-dark text-xs font-space">
                    <div className="flex gap-1 py-1 px-0.5">
                      <span
                        className="w-1.5 h-1.5 bg-blue-500 dark:bg-cyan-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 bg-blue-500 dark:bg-cyan-400 rounded-full animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 bg-blue-500 dark:bg-cyan-400 rounded-full animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Quick replies buttons drawer */}
            <div className="px-4 py-3 border-t border-border-light dark:border-border-dark flex gap-2 overflow-x-auto no-scrollbar whitespace-nowrap bg-slate-50/40 dark:bg-slate-900/10">
              {quickReplies.map((reply) => (
                <button
                  key={reply.id}
                  onClick={() => handleQuickReplyClick(reply)}
                  className="px-3 py-1.5 rounded-full border border-border-light dark:border-border-dark/60 bg-white/80 dark:bg-bg-dark/40 text-[10px] font-space font-bold text-secondary-light hover:text-blue-600 dark:text-secondary-dark dark:hover:text-cyan-400 hover:border-blue-500/40 dark:hover:border-cyan-400/40 transition-all cursor-pointer select-none shadow-xs"
                >
                  {reply.label}
                </button>
              ))}
            </div>

            {/* TextInput Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputVal);
              }}
              className="p-3 border-t border-border-light dark:border-border-dark flex items-center gap-2 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md"
            >
              <input
                type="text"
                placeholder="Ask custom question..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="grow px-3.5 py-2.5 rounded-xl border border-border-light dark:border-border-dark bg-white/10 dark:bg-bg-dark/20 text-xs font-space text-text-light dark:text-text-dark focus:outline-none focus:border-blue-600 dark:focus:border-cyan-400 placeholder:text-slate-400 transition-colors"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-xl bg-linear-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer shadow-md"
                aria-label="Send message"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
