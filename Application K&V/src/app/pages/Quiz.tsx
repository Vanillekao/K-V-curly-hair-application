import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, Sparkles, Wand2, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { toast } from "sonner";

// Simple, illustrated questions for all ages
const questions = [
  {
    id: 1,
    question: "Lorsque vos cheveux sèchent naturellement, quelle est leur forme ?",
    image: "https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?w=800&auto=format&fit=crop&q=60",
    options: [
      { 
        value: "Raides", 
        label: "Ils restent droits, sans mouvement particulier", 
        image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=200&h=200&fit=crop",
        points: { "1A": 5, "1B": 4, "2A": 1 } 
      },
      { 
        value: "Ondulés", 
        label: "Ils forment de légères vagues", 
        image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=200&h=200&fit=crop",
        points: { "2A": 4, "2B": 4, "2C": 4 } 
      },
      { 
        value: "Bouclés", 
        label: "Ils forment des boucles ou des ressorts définis", 
        image: "https://images.unsplash.com/photo-1582095133179-bfd08d2c943e?w=200&h=200&fit=crop",
        points: { "3A": 4, "3B": 4, "3C": 4 } 
      },
      { 
        value: "Crépus", 
        label: "Ils sont très serrés, en forme de Z ou compacts", 
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop",
        points: { "4A": 4, "4B": 4, "4C": 4 } 
      },
    ],
  },
  {
    id: 2,
    question: "Au toucher, comment décririez-vous la texture de vos cheveux ?",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&auto=format&fit=crop&q=60",
    options: [
      { 
        value: "Doux & Fin", 
        label: "Comme de la soie, texture légère", 
        points: { "1A": 2, "2A": 2, "3A": 1 } 
      },
      { 
        value: "Cotonneux", 
        label: "Moelleux comme du coton", 
        points: { "3B": 2, "3C": 2, "4A": 2 } 
      },
      { 
        value: "Sec & Épais", 
        label: "Texture plus rêche ou épaisse", 
        points: { "4B": 2, "4C": 2 } 
      },
    ],
  },
  {
    id: 3,
    question: "Lorsque vous étirez doucement une mèche, comment réagit-elle ?",
    image: "https://images.unsplash.com/photo-1492106087820-71f1717878e2?w=800&auto=format&fit=crop&q=60",
    options: [
      { 
        value: "Peu de changement", 
        label: "Elle ne s'allonge pas beaucoup", 
        points: { "1A": 3, "2A": 2 } 
      },
      { 
        value: "Rebondit", 
        label: "Elle revient en place comme un ressort", 
        points: { "3A": 3, "3B": 3, "3C": 3 } 
      },
      { 
        value: "S'étire beaucoup", 
        label: "Elle s'étire significativement (shrinkage)", 
        points: { "4A": 3, "4B": 3, "4C": 3 } 
      },
    ],
  },
];

export function Quiz() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [showResult, setShowResult] = useState(false);
  const [calculatedType, setCalculatedType] = useState("3B");

  const handleOptionClick = (points: Record<string, number>) => {
    // Add points
    const newScores = { ...scores };
    Object.entries(points).forEach(([key, val]) => {
      newScores[key] = (newScores[key] || 0) + val;
    });
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 400);
    } else {
      finishQuiz(newScores);
    }
  };

  const finishQuiz = (finalScores: Record<string, number>) => {
    // Find highest score
    let maxScore = -1;
    let winningType = "3B"; // Default fallback
    
    Object.entries(finalScores).forEach(([type, score]) => {
      if (score > maxScore) {
        maxScore = score;
        winningType = type;
      }
    });

    setCalculatedType(winningType);
    setShowResult(true);
    
    localStorage.setItem("hairType", winningType);
    localStorage.setItem("quizCompleted", "true");
  };

  const getResultContent = (type: string) => {
    // Simplified results for broad categories
    if (type.startsWith("1") || type.startsWith("2")) {
      return {
        title: "Ondulés & Souples",
        desc: "Vos cheveux présentent de belles ondulations naturelles. Ils apprécient les textures légères.",
        routine: "Shampoing doux + Après-shampoing léger + Spray texturisant",
        image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&auto=format&fit=crop"
      };
    } else if (type.startsWith("3")) {
      return {
        title: "Bouclés & Définis",
        desc: "De magnifiques boucles rebondies ! Elles demandent de l'hydratation pour révéler leur brillance.",
        routine: "Crème hydratante + Gelée définition + Plopping",
        image: "https://images.unsplash.com/photo-1582095133179-bfd08d2c943e?w=600&auto=format&fit=crop"
      };
    } else {
      return {
        title: "Crépus & Versatiles",
        desc: "Une texture riche et magnifique ! Vos cheveux nécessitent une hydratation profonde et protectrice.",
        routine: "Bain d'huile + Masque profond + Beurre scellant",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop"
      };
    }
  };

  if (showResult) {
    const result = getResultContent(calculatedType);
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl p-8 shadow-xl max-w-md w-full border border-purple-100"
        >
          <div className="w-24 h-24 bg-purple-100 rounded-full mx-auto mb-6 flex items-center justify-center">
            <Sparkles className="w-12 h-12 text-purple-600" />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Diagnostic Terminé</h2>
          <p className="text-gray-500 mb-6">Voici votre profil capillaire personnalisé.</p>
          
          <div className="bg-purple-50 rounded-2xl p-6 mb-6">
            <h3 className="text-xl font-bold text-purple-700 mb-2">{result.title} (Type {calculatedType})</h3>
            <p className="text-gray-600 mb-4 text-sm">{result.desc}</p>
            
            <div className="bg-white rounded-xl p-3 text-left border border-purple-100">
              <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Votre routine recommandée</span>
              <p className="text-gray-800 font-medium mt-1">{result.routine}</p>
            </div>
          </div>

          <Button 
            onClick={() => navigate("/")}
            className="w-full h-12 text-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 rounded-xl"
          >
            Accéder à mon tableau de bord <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col">
      {/* Header */}
      <div className="p-6 flex items-center justify-between">
        {currentQuestion > 0 ? (
           <button onClick={() => setCurrentQuestion(currentQuestion - 1)} className="p-2 bg-white rounded-full shadow-sm">
             <ChevronLeft className="w-6 h-6 text-gray-600" />
           </button>
        ) : (
          <div className="w-10" />
        )}
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-purple-500 uppercase tracking-wider">Étape {currentQuestion + 1}/{questions.length}</span>
          <div className="flex gap-1 mt-1">
            {questions.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-2 h-2 rounded-full transition-colors ${idx === currentQuestion ? "bg-purple-600" : "bg-gray-200"}`}
              />
            ))}
          </div>
        </div>
        <div className="w-10" />
      </div>

      {/* Content */}
      <div className="flex-1 max-w-md mx-auto w-full p-6 flex flex-col items-center">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="w-full"
        >
          {/* Illustration Area */}
          <div className="aspect-[4/3] rounded-3xl overflow-hidden mb-8 shadow-sm border border-stone-100 relative group">
             <ImageWithFallback
                src={currentQ.image}
                alt="Illustration"
                className="w-full h-full object-cover"
                fallback="scenery"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6">
                <h2 className="text-2xl font-bold text-white leading-tight">
                  {currentQ.question}
                </h2>
             </div>
          </div>

          {/* Options */}
          <div className="grid gap-4">
            {currentQ.options.map((option, idx) => (
              <motion.button
                key={idx}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleOptionClick(option.points)}
                className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:border-purple-300 transition-colors text-left group"
              >
                {option.image && (
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                    <ImageWithFallback 
                      src={option.image} 
                      alt={option.label}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      fallback="scenery"
                    />
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">{option.value}</h3>
                  <p className="text-gray-500 text-sm leading-snug">{option.label}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
