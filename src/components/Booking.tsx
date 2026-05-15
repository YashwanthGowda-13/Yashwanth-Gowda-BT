import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { db, handleFirestoreError, OperationType, auth } from "../services/firebase";
import { collection, onSnapshot, doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { Seat } from "../types";
import { ChevronLeft, CheckCircle2, Armchair } from "lucide-react";

interface BookingProps {
  onBack: () => void;
}

export default function Booking({ onBack }: BookingProps) {
  const [seats, setSeats] = useState<Seat[]>([]);
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "seats"), (snapshot) => {
      const seatData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Seat));
      seatData.sort((a, b) => {
        if (a.row !== b.row) return a.row.localeCompare(b.row);
        return a.number - b.number;
      });
      setSeats(seatData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "seats");
    });
    return () => unsub();
  }, []);

  const handleSeatClick = (id: string, status: string) => {
    if (status === 'booked' || isProcessing) return;
    setSelectedSeat(prev => prev === id ? null : id);
  };

  const confirmBooking = async () => {
    if (!selectedSeat || isProcessing) return;
    
    setIsProcessing(true);
    try {
      const seatRef = doc(db, "seats", selectedSeat);
      await updateDoc(seatRef, {
        status: 'booked',
        updatedAt: serverTimestamp(),
        bookedBy: auth.currentUser?.uid || 'anonymous'
      });
      setSelectedSeat(null);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error("Booking failed:", error);
      handleFirestoreError(error, OperationType.UPDATE, `seats/${selectedSeat}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-theatre-black relative overflow-hidden">
      {/* Header */}
      <header className="p-4 flex items-center gap-4 bg-red-950/40 border-b border-theatre-gold/30 shadow-2xl backdrop-blur-md">
        <button onClick={onBack} className="text-theatre-gold hover:scale-110 active:scale-90 transition-transform">
          <ChevronLeft size={28} />
        </button>
        <div>
          <h1 className="text-xl gold-text font-bold leading-none">Select Seats</h1>
          <p className="text-[10px] text-theatre-gold/60 uppercase tracking-[0.2em] mt-1 font-bold">Main Balcony</p>
        </div>
      </header>

      {/* Main Grid Area */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col items-center pb-32">
        {/* Stage Indicator */}
        <div className="w-full max-w-sm mb-12 mt-4 relative">
          <div className="h-2 bg-gradient-to-r from-transparent via-theatre-gold/60 to-transparent rounded-full shadow-[0_0_30px_rgba(255,215,0,0.5)]" />
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-32 bg-theatre-gold/5 blur-3xl rounded-full" />
          <p className="text-center text-[10px] text-theatre-gold font-black uppercase mt-4 tracking-[1.5em]">STAGE</p>
        </div>

        {/* Dynamic Seat Grid */}
        <div className="grid grid-cols-6 gap-3 p-6 rounded-3xl bg-white/5 border border-white/10 shadow-inner">
          {seats.map((seat) => {
            const isBooked = seat.status === 'booked';
            const isSelected = selectedSeat === seat.id;
            
            return (
              <motion.button
                key={seat.id}
                whileHover={{ scale: (isBooked || isProcessing) ? 1 : 1.15 }}
                whileTap={{ scale: (isBooked || isProcessing) ? 1 : 0.9 }}
                onClick={() => handleSeatClick(seat.id, seat.status)}
                disabled={isBooked || isProcessing}
                className={`
                  relative w-12 h-14 rounded-lg flex flex-col items-center justify-center transition-all duration-300 border-2
                  ${isBooked 
                    ? 'bg-red-600/20 border-red-600 text-red-500 opacity-60 grayscale-[0.5]' 
                    : isSelected
                      ? 'bg-amber-400 border-amber-400 text-black shadow-[0_0_20px_rgba(251,191,36,0.6)] z-10 scale-110'
                      : 'bg-emerald-500/10 border-emerald-500 text-emerald-400 hover:bg-emerald-500/20'
                  }
                `}
              >
                <Armchair size={20} className={`${isSelected ? 'text-black' : ''}`} />
                <span className={`text-[10px] font-black tracking-tighter ${isSelected ? 'text-black' : ''}`}>
                  {seat.row}{seat.number}
                </span>
                
                {isBooked && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-[2px] bg-red-600/50 rotate-45" />
                    <div className="w-full h-[2px] bg-red-600/50 -rotate-45" />
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex justify-between w-full max-w-xs mt-10 p-4 bg-white/5 rounded-2xl border border-white/5">
          <div className="flex flex-col items-center gap-1">
            <div className="w-5 h-5 bg-emerald-500 rounded-md shadow-[0_0_10px_rgba(16,185,129,0.3)]" /> 
            <span className="text-[8px] font-bold text-emerald-400 uppercase tracking-tighter">Available</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-5 h-5 bg-amber-400 rounded-md shadow-[0_0_10px_rgba(251,191,36,0.3)]" /> 
            <span className="text-[8px] font-bold text-amber-400 uppercase tracking-tighter">Selected</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="w-5 h-5 bg-red-600 rounded-md opacity-60" /> 
            <span className="text-[8px] font-bold text-red-500 uppercase tracking-tighter">Booked</span>
          </div>
        </div>
      </div>

      {/* Footer / Confirm Panel */}
      <AnimatePresence>
        {selectedSeat && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="absolute bottom-0 left-0 right-0 p-6 bg-red-950 border-t-2 border-theatre-gold/40 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] z-50 rounded-t-[40px]"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white/60 text-[10px] font-black uppercase tracking-widest">Selected Seat</p>
                <p className="text-3xl font-black gold-text">
                  {seats.find(s => s.id === selectedSeat)?.row}
                  {seats.find(s => s.id === selectedSeat)?.number}
                </p>
              </div>
              <div className="text-right">
                <p className="text-white/60 text-[10px] font-black uppercase tracking-widest font-sans">Price</p>
                <p className="text-2xl font-black text-white">₹350</p>
              </div>
            </div>
            
            <button 
              onClick={confirmBooking}
              disabled={isProcessing}
              className="w-full bg-theatre-gold hover:bg-yellow-400 text-red-950 font-black py-4 rounded-2xl shadow-2xl transition-all active:scale-[0.98] flex items-center justify-center gap-3 uppercase tracking-tighter text-lg border-b-4 border-yellow-700"
            >
              {isProcessing ? (
                <div className="w-6 h-6 border-4 border-red-950/20 border-t-red-950 rounded-full animate-spin" />
              ) : (
                <>
                  <CheckCircle2 size={24} />
                  Confirm Ticket
                </>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Popup */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="absolute inset-0 z-[100] flex items-center justify-center pointer-events-none p-6"
          >
            <div className="bg-emerald-600 text-white p-8 rounded-[40px] shadow-[0_0_100px_rgba(16,185,129,0.5)] flex flex-col items-center gap-4 border-4 border-emerald-400">
              <CheckCircle2 size={64} className="animate-bounce" />
              <div className="text-center">
                <p className="text-2xl font-black uppercase">Reserved!</p>
                <p className="text-xs text-white/80 font-bold">Your seat is locked in.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
