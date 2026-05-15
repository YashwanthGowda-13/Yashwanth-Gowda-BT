import { motion } from "motion/react";
import { Actor } from "../types";
import { ChevronLeft, Star, Quote } from "lucide-react";

interface CastProps {
  cast: Actor[];
  onBack: () => void;
}

const ACTOR_INTROS: Record<string, string> = {
  "Ramesh": "A veteran lead with a voice that commands the stage. His portrayal of heroic figures is legendary across Karnataka.",
  "Kavya": "The heart of every drama, Kavya brings deep emotion and grace to her roles, captivating audiences for over a decade.",
  "Suresh": "The master of timing. When Suresh walks on stage, laughter follows. His unique style has made him a household name.",
  "Mahesh": "The most feared villain of the theatre. His intense gaze and powerful dialogue delivery make every conflict feel real.",
  "Lakshmi": "Portraying the soul of rural Karnataka, her motherly roles bring tears and warmth to every performance.",
  "Ravi": "A natural leader on and off stage. His portrayal of village authority is rooted in absolute authenticity."
};

export default function Cast({ cast, onBack }: CastProps) {
  return (
    <div className="min-h-screen bg-theatre-black pb-24 overflow-y-auto no-scrollbar">
      {/* Dynamic Header */}
      <header className="p-4 sticky top-0 bg-theatre-maroon z-20 flex items-center gap-4 border-b border-theatre-gold/20 shadow-2xl">
        <button 
          onClick={onBack} 
          className="text-theatre-gold hover:scale-110 transition-transform active:scale-95"
        >
          <ChevronLeft size={24} />
        </button>
        <div>
          <h1 className="text-xl gold-text font-serif font-bold leading-tight">Stage Stars</h1>
          <p className="text-[10px] text-theatre-gold/60 uppercase tracking-[0.2em] font-medium">Tonight's Performance</p>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Intro Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-theatre-maroon to-theatre-black p-6 rounded-2xl border-2 border-theatre-gold/10 relative overflow-hidden"
        >
          <Quote className="absolute -top-2 -right-2 text-theatre-gold/5 w-24 h-24 rotate-12" />
          <h2 className="text-2xl text-theatre-gold font-serif italic mb-2 relative z-10">Legendary Talent</h2>
          <p className="text-sm text-theatre-paper/70 leading-relaxed relative z-10">
            Meet the finest artists of our troupe. Each performer brings decades of tradition and passion to the light of the stage.
          </p>
        </motion.div>

        {/* Artist Grid */}
        <div className="grid grid-cols-1 gap-6">
          {cast.map((actor, index) => (
            <motion.div
              key={actor.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-theatre overflow-hidden bg-theatre-maroon/10 border border-theatre-gold/20 flex flex-col sm:flex-row"
            >
              <div className="relative w-full sm:w-32 h-48 sm:h-auto overflow-hidden">
                <img 
                  src={actor.photo} 
                  alt={actor.name} 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-theatre-black via-transparent to-transparent sm:bg-gradient-to-r" />
                <div className="absolute top-2 left-2 bg-theatre-gold/20 backdrop-blur-sm p-1 rounded">
                  <Star size={12} className="text-theatre-gold fill-theatre-gold" />
                </div>
              </div>

              <div className="p-4 flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-2xl text-theatre-gold font-serif font-bold">{actor.name}</h3>
                  <span className="text-[10px] bg-theatre-gold/10 text-theatre-gold px-2 py-0.5 rounded border border-theatre-gold/20 font-bold uppercase">
                    {actor.role}
                  </span>
                </div>
                
                <p className="text-sm text-theatre-paper/80 leading-relaxed italic border-l-2 border-theatre-gold/30 pl-3 my-3">
                  {ACTOR_INTROS[actor.name] || "A dedicated performer with a deep passion for the traditional arts and storytelling."}
                </p>

                <div className="flex gap-2 mt-4 text-[10px] text-theatre-gold/40 font-bold uppercase tracking-widest">
                  <span>Traditional Style</span>
                  <span>•</span>
                  <span>15+ Years Exp.</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer info */}
        <div className="text-center pt-8 pb-12">
          <div className="w-16 h-0.5 bg-theatre-gold/20 mx-auto mb-4" />
          <p className="text-[10px] text-theatre-gold/40 uppercase tracking-[0.3em]">Namma-Mela Theatre Troupe</p>
        </div>
      </div>
    </div>
  );
}
