import { BottomNav } from "../components/BottomNav";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Settings, Sparkles, CheckCircle2, Award, Camera, Heart, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { motion } from "motion/react";
import { toast } from "sonner";

const HAIR_TYPE_INFO: Record<string, { name: string; description: string; tips: string[] }> = {
  "2A": {
    name: "Ondulé Fin",
    description: "Cheveux avec de légères vagues en forme de S, texture fine et lisse.",
    tips: [
      "Utilisez des produits légers pour ne pas alourdir",
      "Séchez à l'air libre ou avec un diffuseur",
      "Évitez les huiles trop lourdes",
    ],
  },
  "2B": {
    name: "Ondulé Moyen",
    description: "Vagues en S plus définies, texture moyenne avec un peu de volume.",
    tips: [
      "Moussez pour définir les vagues",
      "Utilisez un gel léger",
      "Séchage tête en bas pour le volume",
    ],
  },
  "2C": {
    name: "Ondulé Épais",
    description: "Vagues en S prononcées avec tendance au frisottis.",
    tips: [
      "Hydratez régulièrement",
      "Utilisez un gel ou une crème coiffante",
      "Technique du plopping recommandée",
    ],
  },
  "3A": {
    name: "Bouclé Large",
    description: "Boucles larges et souples en forme de spirale.",
    tips: [
      "Définissez avec un curl cream",
      "Scrunchez pour activer les boucles",
      "Hydratation moyenne nécessaire",
    ],
  },
  "3B": {
    name: "Bouclé Moyen",
    description: "Boucles bien définies en spirales, texture élastique.",
    tips: [
      "Hydratation intensive",
      "Méthode LOC (Liquid-Oil-Cream)",
      "Protégez la nuit avec bonnet satin",
    ],
  },
  "3C": {
    name: "Bouclé Serré",
    description: "Boucles serrées en tire-bouchon, texture dense.",
    tips: [
      "Hydratation quotidienne essentielle",
      "Démêlez uniquement sur cheveux mouillés",
      "Utilisez des produits riches",
    ],
  },
  "4A": {
    name: "Crépu Souple",
    description: "Petites boucles en spirale très serrées, pattern en S.",
    tips: [
      "Hydratation maximale nécessaire",
      "Méthode LOC ou LCO",
      "Coiffures protectrices recommandées",
    ],
  },
  "4B": {
    name: "Crépu Zigzag",
    description: "Texture en zigzag, peu de pattern défini.",
    tips: [
      "Scellez l'hydratation avec une huile/beurre",
      "Manipulez délicatement",
      "Coiffures protectrices essentielles",
    ],
  },
  "4C": {
    name: "Crépu Dense",
    description: "Cheveux très serrés sans motif de boucle visible, très fragiles.",
    tips: [
      "Hydratation intensive quotidienne",
      "Pré-poo avant chaque shampoing",
      "Patience et douceur dans le démêlage",
      "Coiffures protectrices obligatoires",
    ],
  },
};

export function Profile() {
  const navigate = useNavigate();
  const hairType = localStorage.getItem("hairType") || null;
  const quizCompleted = localStorage.getItem("quizCompleted") === "true";
  const scanCompleted = localStorage.getItem("scanCompleted") === "true";
  const userName = localStorage.getItem("userName") || "Utilisateur";

  const hairInfo = hairType ? HAIR_TYPE_INFO[hairType] : null;

  // Calculate profile completion
  const completionItems = [
    { completed: !!hairType, label: "Type de cheveux défini" },
    { completed: quizCompleted || scanCompleted, label: "Diagnostic effectué" },
  ];
  const completionPercentage = (completionItems.filter((i) => i.completed).length / completionItems.length) * 100;

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("authProvider");
    localStorage.removeItem("userName");
    toast.success("Déconnexion réussie");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-lg mx-auto p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">Mon Profil</h1>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                <Settings className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-white hover:bg-white/20"
                onClick={handleLogout}
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1508204152195-1ce799200f89?w=100&h=100&fit=crop"
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover border-4 border-white"
                fallback="user"
              />
              <button className="absolute -bottom-1 -right-1 p-1.5 bg-white rounded-full shadow-md">
                <Camera className="w-3 h-3 text-purple-600" />
              </button>
            </div>
            <div>
              <h2 className="text-xl font-semibold">{userName}</h2>
              <p className="text-purple-100 text-sm">Membre depuis février 2026</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto p-4 space-y-4">
        {/* Completion card */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Profil Capillaire</h3>
            <span className="text-sm text-gray-500">{Math.round(completionPercentage)}%</span>
          </div>
          <Progress value={completionPercentage} className="mb-4" />
          <div className="space-y-2">
            {completionItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm">
                <CheckCircle2
                  className={`w-4 h-4 ${
                    item.completed ? "text-green-500" : "text-gray-300"
                  }`}
                />
                <span className={item.completed ? "text-gray-700" : "text-gray-400"}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Hair type result */}
        {hairType && hairInfo ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-6 text-white shadow-lg"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-white/20 rounded-full">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-purple-100">Votre type de cheveux</p>
                <h2 className="text-3xl font-bold">{hairType}</h2>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-lg p-4 mb-4">
              <h3 className="font-semibold text-lg mb-2">{hairInfo.name}</h3>
              <p className="text-sm text-purple-50">{hairInfo.description}</p>
            </div>

            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Award className="w-4 h-4" />
                Conseils personnalisés
              </h4>
              <ul className="space-y-2">
                {hairInfo.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <span className="text-yellow-300 mt-0.5">✨</span>
                    <span className="text-purple-50">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ) : (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center">
            <div className="p-4 bg-purple-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="font-semibold mb-2">Découvrez votre type de cheveux</h3>
            <p className="text-sm text-gray-600 mb-4">
              Répondez au quiz ou utilisez le scanner pour obtenir des recommandations
              personnalisées
            </p>
            <div className="flex gap-3 justify-center">
              <Link to="/quiz">
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Faire le quiz
                </Button>
              </Link>
              <Link to="/scanner">
                <Button variant="outline">
                  <Camera className="w-4 h-4 mr-2" />
                  Scanner
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-3">
          <Link to="/products" className="block">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 hover:border-purple-300 transition-colors">
              <div className="p-2 bg-green-100 rounded-full w-10 h-10 flex items-center justify-center mb-3">
                <Heart className="w-5 h-5 text-green-600" />
              </div>
              <h4 className="font-semibold text-sm mb-1">Mes Favoris</h4>
              <p className="text-xs text-gray-500">Produits sauvegardés</p>
            </div>
          </Link>

          <Link to="/admin" className="block">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 hover:border-purple-300 transition-colors">
              <div className="p-2 bg-purple-100 rounded-full w-10 h-10 flex items-center justify-center mb-3">
                <Settings className="w-5 h-5 text-purple-600" />
              </div>
              <h4 className="font-semibold text-sm mb-1">Administration</h4>
              <p className="text-xs text-gray-500">Gérer le contenu</p>
            </div>
          </Link>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
          <h3 className="font-semibold mb-4">Activité</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-purple-600">
                {localStorage.getItem("hairEvents") ? JSON.parse(localStorage.getItem("hairEvents")!).length : 0}
              </p>
              <p className="text-xs text-gray-500 mt-1">Événements</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-pink-600">
                {localStorage.getItem("productReviews") ? JSON.parse(localStorage.getItem("productReviews")!).filter((r: any) => r.username === "Moi").length : 0}
              </p>
              <p className="text-xs text-gray-500 mt-1">Avis</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-amber-600">
                {localStorage.getItem("chatMessages") ? JSON.parse(localStorage.getItem("chatMessages")!).length : 0}
              </p>
              <p className="text-xs text-gray-500 mt-1">Messages</p>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}