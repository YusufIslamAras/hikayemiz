'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
// Konfeti kütüphanesini içe aktarıyoruz
import confetti from 'canvas-confetti';

export default function AskOutPage() {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [accepted, setAccepted] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);

  const messages = [
    "Hayır",
    "Emin misin?",
    "Bir daha düşün...",
    "Beni üzüyorsun ama :(",
    "Lütfen? ❤️",
    "Bak tıklarım valla!",
    "Sana bir şans veriyorum...",
    "Hala mı hayır? :)"
  ];

  const moveButton = () => {
    // Butonun çok uzağa gitmemesi ama ekran içinde kalması için
    const x = Math.random() * (window.innerWidth / 2) - (window.innerWidth / 4);
    const y = Math.random() * (window.innerHeight / 2) - (window.innerHeight / 4);
    
    setNoButtonPos({ x, y });
    if (messageIndex < messages.length - 1) {
      setMessageIndex(prev => prev + 1);
    }
  };

  // Evet'e tıklandığında çalışacak fonksiyon
  const handleYesClick = () => {
    // 1. Konfetiyi patlat!
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // Ekranın iki yanından konfeti fırlat
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);

    // 2. Durumu kabul edildi olarak güncelle
    setAccepted(true);
  };

  if (accepted) {
    return (
      <main className="flex flex-col items-center justify-center h-screen bg-rose-50 text-center p-6">
        <motion.div 
          initial={{ scale: 0, rotate: -180 }} 
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 0.8 }}
        >
          <span className="text-8xl">🥰</span>
          <h1 className="text-5xl font-extrabold text-rose-600 mt-6 drop-shadow-sm">
            Oley! Biliyordum!
          </h1>
          <p className="mt-4 text-xl text-rose-400 font-medium">
            En kısa zamanda kahve planı yapıyoruz o zaman. ❤️
          </p>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="relative flex flex-col items-center justify-center h-screen bg-slate-950 text-white overflow-hidden font-sans">
      {/* Arka plan süslemesi */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-900/20 via-slate-950 to-slate-950 -z-10" />

      <motion.h1 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-4xl md:text-6xl font-black mb-16 text-center px-4 leading-tight"
      >
        Benimle bir kahve içmeye <br /> <span className="text-rose-500 underline decoration-rose-500/30">çıkar mısın?</span> ☕
      </motion.h1>

      <div className="flex flex-col md:flex-row gap-12 items-center justify-center min-h-[100px]">
        {/* EVET BUTONU */}
        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleYesClick} // Yeni fonksiyonu buraya bağladık
          className="z-10 bg-emerald-500 hover:bg-emerald-400 text-white px-12 py-5 rounded-2xl text-3xl font-bold transition-colors shadow-[0_0_40px_rgba(16,185,129,0.3)]"
        >
          Evet
        </motion.button>

        {/* HAYIR BUTONU */}
        <motion.button
          animate={{ x: noButtonPos.x, y: noButtonPos.y }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          onMouseEnter={moveButton}
          onClick={moveButton}
          className="bg-rose-600/20 border-2 border-rose-600 text-rose-600 px-8 py-3 rounded-xl text-xl font-semibold backdrop-blur-sm whitespace-nowrap"
        >
          {messages[messageIndex]}
        </motion.button>
      </div>

      <p className="absolute bottom-10 text-slate-500 text-sm font-light">
        * "Hayır" butonu biraz inatçıdır, pek şansın yok...
      </p>
    </main>
  );
}