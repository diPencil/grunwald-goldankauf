import { Star, Coins, Gem, Watch, Award, Sparkles, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const marqueeItems = [
  { icon: Coins, label: 'Goldankauf' },
  { icon: Gem, label: 'Luxusschmuck' },
  { icon: Watch, label: 'Premium Uhren' },
  { icon: Award, label: 'Zertifizierter Ankauf' },
  { icon: Sparkles, label: 'Diamanten & Edelsteine' },
  { icon: ShieldCheck, label: 'Sichere Abwicklung' },
  { icon: Coins, label: 'Zahngold & Altgold' },
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  // Premium staggered animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const marqueeGroup = (
    <div className="flex items-center gap-12 px-6">
      {marqueeItems.map((item, idx) => (
        <div key={idx} className="flex items-center gap-3">
          <item.icon className="w-4 h-4 text-[#D4AF37]/80" />
          <span className="text-[10px] uppercase font-semibold tracking-[0.25em] text-gray-300 whitespace-nowrap">
            {item.label}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/20" />
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="startseite"
      className="relative min-h-[100dvh] flex flex-col justify-between overflow-hidden gradient-dark pt-24 pb-6"
    >
      {/* Cinematic ambient background glow and deep gradient layers */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100"
          style={{ backgroundImage: "url('/herosection.jpg')" }}
          aria-hidden
        />
      </div>

      {/* Main centered hero layout */}
      <div className="flex-1 flex flex-col justify-center items-center relative z-10 px-4 sm:px-6 lg:px-8 mt-4 lg:-mt-2">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h1
            variants={itemVariants}
            className="font-bold text-center mb-4 leading-tight tracking-tight text-balance flex flex-col items-center"
          >
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl text-white font-serif font-normal mb-1 sm:mb-2 block w-full text-center">
              Willkommen bei
            </span>
            <motion.span 
              className="text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[4rem] text-gradient-gold block relative cursor-default"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
            >
              GRÜNWALD GOLDANKAUF
            </motion.span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-gray-300/90 mb-6 max-w-2xl mx-auto leading-relaxed font-sans"
          >
            Ihr vertrauenswürdiger Partner für den Ankauf von Gold, Schmuck, Diamanten und Luxusuhren.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-6 max-w-md mx-auto sm:max-w-none"
          >
            <a
              href="#kontakt"
              className="btn-primary-home w-full sm:w-auto px-6 py-3 sm:py-3.5 text-sm sm:text-base font-semibold rounded-lg"
            >
              Jetzt Gold bewerten lassen
            </a>
            <a
              href="#kontakt"
              className="btn-secondary-home w-full sm:w-auto px-6 py-3 sm:py-3.5 text-sm sm:text-base font-semibold rounded-lg"
            >
              Termin vereinbaren
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="inline-flex justify-center"
          >
            <a
              href="https://www.google.com/maps/place/Gr%C3%BCnwald+Gold+Ankau%26verkauf/@48.1214207,11.4608974,12z/data=!3m1!5s0x479ddc12a8e9b8eb:0xa26f8bba0740755a!4m6!3m5!1s0x479ddd001137a927:0x3205b0d0e3f6c!8m2!3d48.0399414!4d11.5221527!16s%2Fg%2F11w3gnr_br?authuser=2&entry=tts&g_ep=EgoyMDI1MDUyMS4wIPu8ASoASAFQAw%3D%3D&skid=9239de23-b246-4377-86d5-835b89e8515a"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 sm:space-x-3 px-5 py-2.5 home-surface-card rounded-full border border-[rgba(47,191,113,0.18)] hover:border-[rgba(47,191,113,0.4)] transition-all cursor-pointer shadow-lg hover:shadow-[0_0_12px_rgba(47,191,113,0.1)] group"
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#D4AF37] fill-current transition-transform group-hover:scale-110 duration-200" style={{ delay: `${i * 50}ms` }} />
                ))}
              </div>
              <span className="text-gray-300 font-medium group-hover:text-white transition-colors text-sm">
                Top Bewertung auf Google
              </span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Infinite scrolling lower horizontal marquee for business items */}
      <div className="w-full relative z-10 select-none mt-8">
        <div className="relative w-full overflow-hidden py-5 border-y border-[rgba(47,191,113,0.12)] bg-[#0b0e0c]/40 backdrop-blur-md">
          {/* Transparent masks for fading left and right edges */}
          <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#0b0e0c] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#0b0e0c] to-transparent z-10 pointer-events-none" />

          <motion.div
            className="flex w-max"
            animate={shouldReduceMotion ? undefined : { x: ['0%', '-50%'] }}
            transition={{
              ease: 'linear',
              duration: 25,
              repeat: Infinity,
            }}
          >
            {marqueeGroup}
            {marqueeGroup}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
