import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { db, handleFirestoreError, OperationType, auth } from "../services/firebase";
import { collection, onSnapshot, addDoc, serverTimestamp, query, orderBy, limit, doc, updateDoc } from "firebase/firestore";
import { generateThankYouReply } from "../services/gemini";
import { Comment } from "../types";
import { ChevronLeft, Send, Sparkles, User, MessageCircle } from "lucide-react";

interface FanWallProps {
  onBack: () => void;
}

export default function FanWall({ onBack }: FanWallProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [userName, setUserName] = useState("");
  const [isPosting, setIsPosting] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "comments"), orderBy("createdAt", "desc"), limit(50));
    const unsub = onSnapshot(q, async (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Comment));
      setComments(data);

      // Seed initial data if empty
      if (snapshot.empty && !isPosting) {
        const samples = [
          { userName: "Arjun", text: "Amazing performance! The stage setup was brilliant.", userId: "sample1" },
          { userName: "Meera", text: "Hero acting was excellent! Such raw emotion.", userId: "sample2" },
          { userName: "Deepak", text: "Very funny comedy scenes! Laughed throughout.", userId: "sample3" },
          { userName: "Sneha", text: "Loved the theatre experience! Truly magical.", userId: "sample4" },
          { userName: "Rahul", text: "Waiting for next show! Already booking tickets.", userId: "sample5" }
        ];
        
        for (const s of samples) {
          await addDoc(collection(db, "comments"), {
            ...s,
            reply: "Thank you for the love! ❤️",
            createdAt: serverTimestamp()
          });
        }
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "comments");
    });
    return () => unsub();
  }, []);

  const postComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment || !userName || isPosting) return;
    setIsPosting(true);
    
    try {
      let reply = "";
      try {
        reply = await generateThankYouReply(newComment);
      } catch (aiError) {
        console.error("AI Reply generation failed:", aiError);
      }

      await addDoc(collection(db, "comments"), {
        userId: auth.currentUser?.uid || "anonymous",
        userName,
        text: newComment,
        reply: reply || null,
        createdAt: serverTimestamp()
      });

      setNewComment("");
      setUserName("");
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, "comments");
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-theatre-black relative">
      {/* Header */}
      <header className="p-4 flex items-center justify-between bg-red-950/40 border-b border-theatre-gold/30 shadow-2xl backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-theatre-gold hover:scale-110 active:scale-90 transition-transform">
            <ChevronLeft size={28} />
          </button>
          <h1 className="text-xl gold-text font-bold">Audience Wall</h1>
        </div>
        <Sparkles className="text-theatre-gold animate-pulse" />
      </header>

      {/* Comments Area */}
      <div className="flex-1 overflow-y-auto px-4 pt-6 pb-40 space-y-4 no-scrollbar">
        <AnimatePresence mode="popLayout">
          {comments.map((comment, index) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: Math.min(index * 0.05, 0.5) }}
              className="space-y-2"
            >
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 shadow-lg backdrop-blur-sm relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-theatre-gold opacity-50" />
                
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-theatre-gold to-yellow-600 flex items-center justify-center text-red-950">
                    <User size={16} strokeWidth={3} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-theatre-gold uppercase tracking-tighter">{comment.userName}</p>
                    <p className="text-[8px] text-white/40 font-bold uppercase">Audience Member</p>
                  </div>
                </div>
                
                <p className="text-sm text-white/90 leading-relaxed pl-2">
                  {comment.text}
                </p>
              </div>

              {comment.reply && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="ml-10 p-3 bg-red-500/10 border border-red-500/20 rounded-2xl relative"
                >
                  <div className="absolute -left-3 top-3 text-red-500">
                    <MessageCircle size={16} fill="currentColor" />
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles size={10} className="text-theatre-gold" />
                    <p className="text-[10px] text-theatre-gold font-black uppercase tracking-widest leading-none">Cast & Crew</p>
                  </div>
                  <p className="text-xs italic text-white/70 leading-relaxed font-serif">
                    "{comment.reply}"
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        
        {comments.length === 0 && !isPosting && (
          <div className="flex flex-col items-center justify-center py-20 opacity-30 text-white">
            <MessageCircle size={64} className="mb-4" />
            <p className="font-black uppercase tracking-widest text-center">No messages yet.<br/>Be the first to speak!</p>
          </div>
        )}
      </div>

      {/* Sticky Input Section */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-theatre-black shadow-[0_-20px_40px_rgba(0,0,0,0.9)] z-[60]">
        <form onSubmit={postComment} className="bg-red-950/40 border-2 border-theatre-gold/30 rounded-[32px] p-2 pr-4 shadow-inner backdrop-blur-xl">
          <div className="flex items-center gap-2 px-4 py-2 border-b border-theatre-gold/10">
            <User size={14} className="text-theatre-gold" />
            <input 
              type="text" 
              placeholder="Your Name" 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="bg-transparent text-xs text-white placeholder-white/30 focus:outline-none w-full font-bold"
              required
            />
          </div>
          <div className="flex items-center gap-2 p-2">
            <textarea
              placeholder="Your message to the cast..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="flex-1 bg-transparent text-sm text-white placeholder-white/30 p-2 focus:outline-none resize-none h-12 no-scrollbar"
              required
            />
            <button 
              type="submit" 
              disabled={isPosting || !newComment || !userName}
              className={`
                p-3 rounded-2xl transition-all active:scale-90
                ${isPosting || !newComment || !userName 
                  ? 'bg-white/5 text-white/20' 
                  : 'bg-theatre-gold text-red-950 shadow-[0_0_15px_rgba(255,215,0,0.4)]'
                }
              `}
            >
              {isPosting ? (
                <div className="w-5 h-5 border-2 border-red-950/20 border-t-red-950 rounded-full animate-spin" />
              ) : (
                <Send size={20} />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
