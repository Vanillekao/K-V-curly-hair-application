import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import { useEffect } from "react";
import { 
  Sparkles, 
  ScanLine, 
  MessageCircle, 
  ShoppingBag, 
  Calendar, 
  Droplets, 
  Play, 
  ArrowRight 
} from "lucide-react";
import { BottomNav } from "../components/BottomNav";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Home() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName")?.split(" ")[0] || "Belle";
  const quizCompleted = localStorage.getItem("quizCompleted") === "true";

  useEffect(() => {
    if (!quizCompleted) {
      navigate("/quiz");
    }
  }, [quizCompleted, navigate]);

  if (!quizCompleted) return null;

  const todayRoutine = {
    type: "Hydratation",
    description: "Vos cheveux ont soif ! Appliquez un leave-in léger aujourd'hui.",
    icon: <Droplets className="w-6 h-6 text-blue-500" />,
    color: "bg-blue-50 text-blue-700 border-blue-100"
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] pb-24">
      {/* Header */}
      <header className="px-6 pt-12 pb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-serif text-stone-800">Bonjour, {userName} !</h1>
          <p className="text-stone-500 text-sm mt-1">Prête pour votre routine ?</p>
        </div>
        <Link to="/profile">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=200&h=200" 
              alt="Profile" 
              className="w-full h-full object-cover"
              fallback="user"
            />
          </div>
        </Link>
      </header>

      <div className="px-6 space-y-6">
        {/* Daily Routine Widget */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-5 rounded-2xl shadow-sm border border-stone-100"
        >
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-stone-400" />
              <span className="text-xs font-medium text-stone-500 uppercase tracking-wider">Routine du jour</span>
            </div>
            <Link to="/calendar" className="text-amber-600 text-xs font-medium hover:underline">
              Voir tout
            </Link>
          </div>
          
          <div className={`p-4 rounded-xl border ${todayRoutine.color} flex items-start gap-4`}>
            <div className="bg-white p-2 rounded-full shadow-sm">
              {todayRoutine.icon}
            </div>
            <div>
              <h3 className="font-semibold text-lg">{todayRoutine.type}</h3>
              <p className="text-sm opacity-90 mt-1 leading-snug">
                {todayRoutine.description}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Link to="/quiz">
            <motion.div 
              whileTap={{ scale: 0.98 }}
              className="bg-purple-50 p-4 rounded-2xl flex flex-col items-center justify-center gap-3 border border-purple-100 h-32 text-center"
            >
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-stone-700 font-medium text-sm">Diagnostic</span>
            </motion.div>
          </Link>

          <Link to="/scanner">
            <motion.div 
              whileTap={{ scale: 0.98 }}
              className="bg-amber-50 p-4 rounded-2xl flex flex-col items-center justify-center gap-3 border border-amber-100 h-32 text-center"
            >
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                <ScanLine className="w-5 h-5" />
              </div>
              <span className="text-stone-700 font-medium text-sm">Scanner</span>
            </motion.div>
          </Link>

          <Link to="/chatbot">
            <motion.div 
              whileTap={{ scale: 0.98 }}
              className="bg-emerald-50 p-4 rounded-2xl flex flex-col items-center justify-center gap-3 border border-emerald-100 h-32 text-center"
            >
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                <MessageCircle className="w-5 h-5" />
              </div>
              <span className="text-stone-700 font-medium text-sm">SOS Expert</span>
            </motion.div>
          </Link>

          <Link to="/products">
            <motion.div 
              whileTap={{ scale: 0.98 }}
              className="bg-rose-50 p-4 rounded-2xl flex flex-col items-center justify-center gap-3 border border-rose-100 h-32 text-center"
            >
              <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center text-rose-600">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="text-stone-700 font-medium text-sm">Boutique</span>
            </motion.div>
          </Link>
        </div>

        {/* Video Feed Teaser */}
        <Link to="/videos">
          <motion.div 
            whileTap={{ scale: 0.98 }}
            className="relative h-40 rounded-2xl overflow-hidden group"
          >
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1594950346062-1786196f30a9?q=80&w=1080&auto=format&fit=crop" 
              alt="Videos" 
              className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105"
              fallback="user"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-5">
              <div className="flex items-center justify-between text-white">
                <div>
                  <h3 className="font-semibold text-lg">Inspiration Vidéo</h3>
                  <p className="text-sm text-white/80">Tutos & Astuces pour vous</p>
                </div>
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Play className="w-5 h-5 fill-white" />
                </div>
              </div>
            </div>
          </motion.div>
        </Link>
      </div>

      <BottomNav />
    </div>
  );
}
