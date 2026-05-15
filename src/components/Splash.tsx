import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { auth, googleProvider } from "../services/firebase";
import { signInWithPopup } from "firebase/auth";
import { LogIn } from "lucide-react";

interface SplashProps {
  onComplete: () => void;
}

export default function Splash({ onComplete }: SplashProps) {
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignIn = async () => {
    setIsSigningIn(true);
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      onComplete();
    } catch (err) {
      console.error("Sign in failed:", err);
      setError("Failed to sign in. Please try again.");
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-theatre-black"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-center px-6"
      >
        <div className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-theatre-gold flex items-center justify-center bg-theatre-red overflow-hidden shadow-[0_0_30px_rgba(255,215,0,0.3)]">
          <span className="text-5xl">🎭</span>
        </div>
        <h1 className="text-4xl md:text-5xl gold-text mb-2 tracking-widest text-shadow-glow">NAMMA-MELA</h1>
        <p className="text-theatre-gold/60 tracking-[0.3em] text-xs uppercase font-bold mb-12">Celebrating Rural Theatre</p>

        <AnimatePresence mode="wait">
          {!auth.currentUser ? (
            <motion.div
              key="auth-ui"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <button
                onClick={handleSignIn}
                disabled={isSigningIn}
                className="w-full max-w-xs mx-auto btn-primary flex items-center justify-center gap-3 py-4 group"
              >
                {isSigningIn ? (
                  <div className="w-5 h-5 border-2 border-theatre-black/30 border-t-theatre-black rounded-full animate-spin" />
                ) : (
                  <>
                    <LogIn size={20} className="group-hover:translate-x-1 transition-transform" />
                    Enter the Theatre
                  </>
                )}
              </button>
              {error && <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest">{error}</p>}
              <p className="text-white/20 text-[9px] uppercase tracking-[0.2em]">Sign in with Google to reserve seats</p>
            </motion.div>
          ) : (
            <motion.div
              key="welcome-ui"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center"
            >
              <div className="w-48 h-1 bg-white/10 mx-auto rounded-full overflow-hidden mb-4">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.5 }}
                  onAnimationComplete={onComplete}
                  className="h-full bg-theatre-gold"
                />
              </div>
              <p className="text-theatre-gold text-[10px] font-bold uppercase tracking-widest animate-pulse">Welcome back...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
