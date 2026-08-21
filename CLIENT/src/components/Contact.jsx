import { useEffect, useState, useRef } from "react";
import { useInView, motion } from "framer-motion";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const fullText =
    "I'm always open to opportunities or collaborations. Let's build something amazing!";
  const email = "margandas03@gmail.com";

  const [typedText, setTypedText] = useState("");
  const [typedEmail, setTypedEmail] = useState("");

  useEffect(() => {
    if (!isInView) return;

    let textIndex = 0;
    let emailIndex = 0;

    const textInterval = setInterval(() => {
      setTypedText(fullText.slice(0, textIndex + 1));
      textIndex++;
      if (textIndex === fullText.length) clearInterval(textInterval);
    }, 20);

    const emailDelay = fullText.length * 20 + 300;

    const emailTimeout = setTimeout(() => {
      const emailInterval = setInterval(() => {
        setTypedEmail(email.slice(0, emailIndex + 1));
        emailIndex++;
        if (emailIndex === email.length) clearInterval(emailInterval);
      }, 40);
    }, emailDelay);

    return () => {
      clearInterval(textInterval);
      clearTimeout(emailTimeout);
    };
  }, [isInView]);

  return (
    <section
      ref={ref}
      id="contact"
      className="snap-start scroll-mt-28 min-h-screen pt-4 pb-12 px-6 sm:px-12 bg-[#030712] font-sans text-center flex flex-col justify-center items-center relative overflow-hidden"
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_bottom,rgba(20,184,166,0.1)_0%,transparent_60%)] pointer-events-none" />
      
      <div className="relative z-10 max-w-2xl bg-white/5 backdrop-blur-md border border-white/10 p-10 md:p-16 rounded-3xl shadow-2xl">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-8 font-display tracking-tight text-white"
        >
          Let's <span className="text-teal-400">Connect</span>
        </motion.h2>

        <p className="text-base sm:text-lg text-gray-300 mb-8 whitespace-pre-wrap leading-relaxed">
          {typedText}
          {isInView && typedText.length < fullText.length && (
            <span className="animate-pulse text-teal-400">|</span>
          )}
        </p>

        <a 
          href={`mailto:${email}`}
          className="inline-block px-8 py-4 bg-teal-500 hover:bg-teal-400 text-black font-semibold rounded-full shadow-[0_0_15px_rgba(20,184,166,0.4)] hover:shadow-[0_0_25px_rgba(20,184,166,0.6)] transition-all duration-300 hover:scale-105"
        >
          {typedEmail}
          {isInView && typedEmail.length < email.length && (
            <span className="animate-pulse opacity-50">|</span>
          )}
        </a>
      </div>
    </section>
  );
};

export default Contact;
