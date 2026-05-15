import { useState, useEffect } from "react";
import { auth, db, handleFirestoreError, OperationType } from "./services/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, serverTimestamp, collection, getDocs, writeBatch } from "firebase/firestore";
import Splash from "./components/Splash";
import Home from "./components/Home";
import Booking from "./components/Booking";
import Cast from "./components/Cast";
import FanWall from "./components/FanWall";
import { DramaDetails, Actor } from "./types";

const PLAYS: DramaDetails[] = [
  { id: "1", name: "Veera Simha", category: "Historical", duration: "2h 45m", description: "A powerful saga of a brave warrior defending his kingdom with honor and sacrifice.", poster: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1000" },
  { id: "2", name: "Raja Huli", category: "Village Legend", duration: "2h 30m", description: "A daring tale of a village youth standing up for justice and the power of true friendship.", poster: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=1000" },
  { id: "3", name: "Karna", category: "Mythology", duration: "3h 15m", description: "The tragic and heroic story of the unsung hero of Mahabharata, known for his divine generosity.", poster: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1000" },
  { id: "4", name: "Mallige Hoovu", category: "Musical Folk", duration: "2h 15m", description: "A fragrant folk musical depicting innocent love and the colorful life in the rural heartlands.", poster: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=1000" },
  { id: "5", name: "Sangolli Rayanna", category: "Patriotic Hero", duration: "3h 0m", description: "The immortal story of the legendary warrior who led a guerrilla war against colonial rule.", poster: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=1000" },
  { id: "6", name: "Namma Ooru", category: "Social / Comedy", duration: "2h 20m", description: "A witty and heartfelt celebration of village life, deep-rooted traditions, and community bonds.", poster: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000" }
];

const CAST: Actor[] = [
  { id: "c1", name: "Ramesh", role: "Hero", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { id: "c2", name: "Kavya", role: "Heroine", photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { id: "c3", name: "Suresh", role: "Comedian", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
  { id: "c4", name: "Mahesh", role: "Villain", photo: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=400&q=80" },
  { id: "c5", name: "Lakshmi", role: "Mother role", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80" },
  { id: "c6", name: "Ravi", role: "Village Leader", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" }
];

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentScreen, setCurrentScreen] = useState("home");
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        await ensureInitialData();
      }
      
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const ensureInitialData = async () => {
    if (!auth.currentUser) return;

    try {
      let seatsSnap;
      try {
        seatsSnap = await getDocs(collection(db, "seats"));
      } catch (readError) {
        handleFirestoreError(readError, OperationType.GET, "seats");
        return;
      }

      if (seatsSnap.empty) {
        const batch = writeBatch(db);
        const rows = ['A', 'B', 'C', 'D'];
        rows.forEach(row => {
          for (let i = 1; i <= 6; i++) {
            const seatId = `${row}${i}`;
            const seatRef = doc(db, "seats", seatId);
            batch.set(seatRef, {
              row,
              number: i,
              status: 'available',
              updatedAt: serverTimestamp()
            });
          }
        });
        try {
          await batch.commit();
        } catch (writeError) {
          handleFirestoreError(writeError, OperationType.WRITE, "seats-initialization");
        }
      }
    } catch (error) {
      console.error("Fatal error in initial sequence:", error);
    }
  };

  if (showSplash) return <Splash onComplete={() => setShowSplash(false)} />;
  
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-theatre-black text-theatre-gold">
        <div className="w-12 h-12 border-4 border-theatre-gold/30 border-t-theatre-gold rounded-full animate-spin mb-4" />
        <p className="text-xs font-bold uppercase tracking-widest animate-pulse">Entering Namma-Mela...</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-theatre-black min-h-screen shadow-2xl relative border-x border-white/5">
      {currentScreen === 'home' && (
        <Home 
          plays={PLAYS} 
          onNavigate={(screen) => setCurrentScreen(screen)} 
          user={user}
        />
      )}
      {currentScreen === 'booking' && (
        <Booking onBack={() => setCurrentScreen('home')} />
      )}
      {currentScreen === 'cast' && (
        <Cast 
          cast={CAST} 
          onBack={() => setCurrentScreen('home')} 
        />
      )}
      {currentScreen === 'fanwall' && (
        <FanWall onBack={() => setCurrentScreen('home')} />
      )}
    </div>
  );
}
