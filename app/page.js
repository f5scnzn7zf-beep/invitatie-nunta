
'use client';

import HTMLFlipBook from 'react-pageflip';
import { motion } from 'framer-motion';
import { CalendarDays, MapPin, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

function Countdown() {
  const weddingDate = new Date('2026-10-31T18:00:00');
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const difference = weddingDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-4 gap-4 max-w-xl mx-auto mt-10">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div
          key={label}
          className="bg-white/80 backdrop-blur-md rounded-3xl p-4 shadow-xl"
        >
          <div className="text-3xl md:text-5xl font-bold text-neutral-800">
            {value}
          </div>
          <div className="uppercase text-sm tracking-widest text-neutral-500 mt-2">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

const pages = [
  { image: '/pagina1.jpg', title: 'Pagina 1' },
  { image: '/pagian2.jpg', title: 'Pagina 2' },
  { image: '/pagina3.jpg', title: 'Pagina 3' },
  { image: '/pagina4.jpg', title: 'Pagina 4' },
];

export default function WeddingInvitation() {
  return (
    <div className="min-h-screen bg-neutral-100 overflow-hidden">
      <div className="px-4 py-10 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <div className="flex justify-center mb-4">
            <Heart className="w-12 h-12 text-black" />
          </div>

          <h1 className="text-black text-5xl md:text-8xl font-serif italic">
            Larisa & Alex
          </h1>

          <p className="text-neutral-500 mt-6 text-lg tracking-[0.3em] uppercase">
            Wedding Invitation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-16 flex justify-center"
        >
          <HTMLFlipBook
            width={380}
            height={540}
            size="stretch"
            minWidth={280}
            maxWidth={500}
            minHeight={400}
            maxHeight={700}
            maxShadowOpacity={0.5}
            showCover={true}
            mobileScrollSupport={true}
            className="shadow-2xl"
          >
            {pages.map((page, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden border border-white"
              >
                <img
                  src={page.image}
                  alt={page.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </HTMLFlipBook>
        </motion.div>

        <Countdown />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-16 max-w-2xl mx-auto"
        >
          <div className="bg-white border rounded-[40px] p-8 text-center shadow-2xl text-black">
            <div className="flex items-center justify-center gap-2 mb-4">
              <CalendarDays className="w-5 h-5" />
              <span className="tracking-wide">31 Octombrie 2026</span>
            </div>

            <div className="flex items-center justify-center gap-2 mb-8">
              <MapPin className="w-5 h-5" />
              <span>Târgu Mureș</span>
            </div>

            <a
              href="https://forms.gle/EXEMPLU"
              target="_blank"
              className="inline-flex items-center justify-center rounded-full bg-black text-white px-10 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              Confirmă prezența (RSVP)
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
