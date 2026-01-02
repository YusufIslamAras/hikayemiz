'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Lock, ArrowRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function SeniorProposal() {
  const [step, setStep] = useState(0); // 0: Şifre, 1-3: Hikaye, 4: Final, 5: Başarı
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });

  // --- BURAYI ÖZELLEŞTİREBİLİRSİN ---
  const CORRECT_PASSWORD = "ilkbulusma"; 
  
  const stories = [
    {
      title: "Her şey nasıl başladı?",
      desc: "Seninle ilk konuştuğumuz o an, aslında sıradan bir gün değildi benim için... Hayatımın en güzel tesadüfüydü.",
      color: "bg-indigo-600"
    },
    {
      title: "Küçük bir istatistik",
      desc: "Bu yıl seninle geçirdiğim her dakika, önceki yıllarımdan %100 daha huzurlu ve mutluydu.",
      color: "bg-purple-600"
    },
    {
      title: "En sevdiğim özelliğin...",
      desc: "Sadece senin yanında kendim olabiliyorum. Bu dünyadaki en güvenli limanım sensin.",
      color: "bg-rose-600"
    }
  ];
  // ---------------------------------

  const handlePasswordSubmit = () => {
    if (password.toLowerCase() === CORRECT_PASSWORD) {
      setStep(1);
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  const moveButton = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    setNoButtonPos({ x, y });
  };

  const handleFinalYes = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ff69b4', '#ffffff']
    });
    setStep(stories.length + 2);
  };

  return (
    <main className="h-screen w-full flex items-center justify-center overflow-hidden font-sans bg-slate-50 selection:bg-rose-200 text-slate-900">
      <AnimatePresence mode="wait">
        
        {/* ADIM 0: ŞİFRE EKRANI */}
        {step === 0 && (
          <motion.div 
            key="login"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center p-8 bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 w-[90%] max-w-md"
          >
            <div className="bg-rose-100 p-4 rounded-full mb-6">
              <Lock className="text-rose-500" size={32} />
            </div>
            <h1 className="text-2xl font-bold mb-2 text-center">Erişim Kısıtlı</h1>
            <p className="text-slate-500 text-sm mb-8 text-center px-4">Bu hikaye sadece ikimize özel. Devam etmek için anahtarı gir.</p>
            <input 
              type="password"
              placeholder="Şifreyi yaz..."
              className={`w-full p-4 bg-slate-50 border-2 rounded-2xl outline-none transition-all text-center text-lg ${error ? 'border-red-400 animate-bounce' : 'border-slate-100 focus:border-rose-400'}`}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handlePasswordSubmit()}
            />
            <button 
              onClick={handlePasswordSubmit}
              className="w-full mt-6 bg-slate-900 text-white p-4 rounded-2xl font-bold hover:bg-slate-800 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              Giriş Yap <ArrowRight size={20} />
            </button>
          </motion.div>
        )}

        {/* ADIM 1-3: HİKAYE KARTLARI (WRAPPED) */}
        {step > 0 && step <= stories.length && (
          <motion.div 
            key={`story-${step}`}
            initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className={`absolute inset-0 flex flex-col items-center justify-center p-10 text-white text-center ${stories[step-1].color}`}
          >
            <span className="text-sm font-bold uppercase tracking-[0.2em] mb-6 opacity-60">Bölüm {step} / {stories.length}</span>
            <motion.h2 
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
              className="text-4xl md:text-7xl font-black mb-8 leading-tight drop-shadow-lg"
            >
              {stories[step-1].title}
            </motion.h2>
            <motion.p 
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
              className="text-xl md:text-3xl max-w-2xl opacity-90 leading-relaxed font-medium"
            >
              "{stories[step-1].desc}"
            </motion.p>
            <button 
              onClick={() => setStep(step + 1)}
              className="mt-16 bg-white text-slate-900 p-6 rounded-full transition-all hover:scale-110 active:scale-90 shadow-2xl"
            >
              <ArrowRight size={32} />
            </button>
          </motion.div>
        )}

        {/* FINAL: TEKLİF EKRANI */}
        {step === stories.length + 1 && (
          <motion.div 
            key="proposal"
            initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center justify-center p-6 text-center max-w-xl"
          >
            <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <Sparkles className="text-rose-500 w-16 h-16 mb-8" />
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-12 leading-[1.1]">
              Bu hikayenin <br /> <span className="text-rose-500 underline decoration-rose-200">asıl kahramanı</span> <br /> olur musun?
            </h1>
            
            <div className="flex flex-col md:flex-row gap-6 items-center relative min-h-[100px] w-full justify-center">
              <button 
                onClick={handleFinalYes}
                className="z-10 bg-rose-500 hover:bg-rose-600 text-white px-12 py-5 rounded-3xl text-3xl font-bold shadow-2xl shadow-rose-200 transition-transform active:scale-95"
              >
                Evet ❤️
              </button>

              <motion.button 
                animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                onMouseEnter={moveButton}
                onClick={moveButton}
                className="bg-slate-200 text-slate-500 px-8 py-4 rounded-2xl text-xl font-semibold"
              >
                Hayır
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* BAŞARI EKRANI */}
        {step === stories.length + 2 && (
          <motion.div 
            key="success"
            initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="text-center p-8 bg-white rounded-[3rem] shadow-2xl border border-rose-50 max-w-md"
          >
            <Heart className="w-24 h-24 text-rose-500 fill-rose-500 mx-auto mb-8 animate-pulse" />
            <h1 className="text-4xl font-black text-slate-900 mb-4">Mükemmel Seçim!</h1>
            <p className="text-slate-500 text-xl leading-relaxed">
              Bu cevabı alacağımı biliyordum. <br /> Şimdi hazırlıklara başlama vakti! 😊
            </p>
          </motion.div>
        )}

      </AnimatePresence>
    </main>
  );
}