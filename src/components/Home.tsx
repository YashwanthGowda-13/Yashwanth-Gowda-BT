import { motion } from "motion/react";
import { DramaDetails, Actor } from "../types";
import { Clock, Tag, Users, MessageSquare, Ticket, LogOut, User as UserIcon } from "lucide-react";
import { User } from "firebase/auth";
import { auth } from "../services/firebase";

interface HomeProps {
  plays: DramaDetails[];
  onNavigate: (screen: string) => void;
  user: User | null;
}

export default function Home({ plays, onNavigate, user }: HomeProps) {
  return (
    <div className="min-h-screen pb-20 overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-red-950 p-4 flex justify-between items-center border-b border-theatre-gold/20 shadow-lg backdrop-blur-md">
        <div className="flex flex-col">
          <h1 className="text-2xl gold-text font-serif font-bold leading-none">Namma-Mela</h1>
          <p className="text-[8px] text-theatre-gold/50 uppercase tracking-widest mt-1 font-bold">Celebrating Rural Theatre</p>
        </div>
        <div className="flex gap-2">
          {user && (
            <button 
              onClick={() => auth.signOut()}
              className="text-theatre-gold p-1.5 rounded-full bg-white/5 border border-theatre-gold/20"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          )}
          <button 
            onClick={() => onNavigate('cast')}
            className="text-theatre-gold text-xs font-bold border border-theatre-gold/30 px-3 py-1 rounded-full bg-white/5"
          >
            CAST
          </button>
          <button 
            onClick={() => onNavigate('fanwall')}
            className="text-theatre-gold text-xs font-bold border border-theatre-gold/30 px-3 py-1 rounded-full bg-white/5"
          >
            FAN WALL
          </button>
        </div>
      </div>

      {/* User Hello */}
      {user && (
        <div className="px-4 py-2 flex items-center gap-2">
          <div className="w-5 h-5 bg-theatre-gold rounded-full flex items-center justify-center">
            <UserIcon size={12} className="text-red-950" />
          </div>
          <p className="text-[10px] text-theatre-gold/80 font-bold uppercase tracking-widest">
            Namaskara, {user.displayName || 'Rasika'}
          </p>
        </div>
      )}

      {/* Plays List */}
      <div className="p-4 space-y-6">
        {plays.map((play) => (
          <motion.div
            key={play.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="card-theatre overflow-hidden border-2 border-theatre-maroon bg-white/5"
          >
            {/* Poster Image */}
            <div className="relative h-48 w-full">
              <img 
                src={play.poster} 
                alt={play.name} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=800&q=80";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>

            {/* Play info */}
            <div className="p-4">
              <h3 className="text-xl text-theatre-gold font-serif font-bold mb-1">{play.name}</h3>
              <div className="flex gap-3 text-[10px] text-theatre-gold/60 mb-3">
                <span className="bg-theatre-maroon/20 px-2 py-0.5 rounded border border-theatre-gold/20">
                  {play.category}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={10} /> {play.duration}
                </span>
              </div>
              
              <p className="text-xs text-white/70 line-clamp-2 mb-4 leading-relaxed">
                {play.description}
              </p>

              <button 
                onClick={() => onNavigate('booking')}
                className="btn-primary w-full py-2.5 text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <Ticket size={16} /> Book Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
