import { useState, useRef, useEffect } from "react";
import { BottomNav } from "../components/BottomNav";
import { Send, Bot, User } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { motion } from "motion/react";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const BOT_RESPONSES: Record<string, string> = {
  bonjour: "Bonjour ! 👋 Je suis votre assistant capillaire personnel. Comment puis-je vous aider avec vos cheveux texturés aujourd'hui ?",
  routine: "Pour une routine optimale, je recommande : \n\n1. Pré-shampoing avec de l'huile de coco\n2. Shampoing doux sans sulfates\n3. Après-shampoing démêlant\n4. Masque hydratant profond (1x/semaine)\n5. Leave-in conditioner\n6. Gel ou crème coiffante\n\nAdaptez selon votre type de cheveux !",
  "wash day": "Pour un wash day réussi :\n\n✨ Étape 1: Démêlez avec les doigts ou un peigne à dents larges\n✨ Étape 2: Shampoing sur cuir chevelu\n✨ Étape 3: Après-shampoing sur les longueurs\n✨ Étape 4: Appliquez vos produits coiffants sur cheveux mouillés\n✨ Étape 5: Séchez à l'air libre ou avec un diffuseur",
  frisottis: "Pour contrôler les frisottis :\n\n💧 Hydratez régulièrement\n💧 Utilisez un gel ou une crème anti-frisottis\n💧 Séchez avec une serviette en microfibre\n💧 Ne touchez pas vos cheveux une fois secs\n💧 Dormez avec un bonnet en satin",
  produits: "Les ingrédients à privilégier :\n\n✅ Beurre de karité\n✅ Huile de coco/jojoba/argan\n✅ Aloe vera\n✅ Glycérine\n\nÀ éviter :\n❌ Sulfates\n❌ Silicones non solubles\n❌ Alcools asséchants\n❌ Parabènes",
  démêlage: "Pour démêler sans casse :\n\n1. Toujours démêler sur cheveux mouillés et enduits d'après-shampoing\n2. Commencez par les pointes\n3. Remontez progressivement vers les racines\n4. Utilisez vos doigts ou un peigne à dents larges\n5. Soyez patient et doux !",
};

const QUICK_QUESTIONS = [
  "Comment créer ma routine ?",
  "Conseils pour le wash day",
  "Réduire les frisottis",
  "Quels produits utiliser ?",
  "Comment démêler ?",
];

export function Chatbot() {
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem("chatMessages");
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
      }));
    }
    return [
      {
        id: 1,
        text: "Bonjour ! Je suis CurlyBot, votre assistant capillaire spécialisé en cheveux texturés. Posez-moi vos questions ! 💇‍♀️✨",
        sender: "bot" as const,
        timestamp: new Date(),
      },
    ];
  });
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(messages));
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Check for keywords
    for (const [keyword, response] of Object.entries(BOT_RESPONSES)) {
      if (lowerMessage.includes(keyword)) {
        return response;
      }
    }

    // Check for hair type questions
    if (lowerMessage.includes("type") && lowerMessage.includes("cheveux")) {
      return "Pour déterminer votre type de cheveux, je vous recommande de faire notre quiz interactif ! Vous pouvez y accéder depuis votre profil. Il analyse la forme de vos boucles, votre porosité et votre densité capillaire pour vous donner une classification précise (2A-4C).";
    }

    if (lowerMessage.includes("huile")) {
      return "Les meilleures huiles pour cheveux texturés :\n\n🌿 Huile de coco : pénètre la fibre, hydrate\n🌿 Huile de jojoba : équilibre le sébum\n🌿 Huile d'argan : nutrition et brillance\n🌿 Huile de ricin : croissance\n\nAppliquez sur cheveux humides pour sceller l'hydratation !";
    }

    if (lowerMessage.includes("croissance") || lowerMessage.includes("pousser")) {
      return "Pour favoriser la croissance :\n\n🌱 Massez votre cuir chevelu régulièrement\n🌱 Maintenez une bonne hydratation\n🌱 Protégez vos pointes (coiffures protectrices)\n🌱 Utilisez de l'huile de ricin\n🌱 Adoptez une alimentation équilibrée\n🌱 Évitez la chaleur excessive";
    }

    // Default response
    return "Je ne suis pas sûr de comprendre votre question. Pourriez-vous la reformuler ? Vous pouvez me poser des questions sur les routines capillaires, les produits, le démêlage, les frisottis, ou tout autre sujet lié aux cheveux texturés ! 😊";
  };

  const sendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue("");

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: getBotResponse(inputValue),
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 500);
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-lg mx-auto p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold">CurlyBot</h1>
              <p className="text-xs text-gray-500">Expert en cheveux texturés</p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 max-w-lg mx-auto w-full">
        <div className="space-y-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${
                message.sender === "user" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  message.sender === "user"
                    ? "bg-amber-500"
                    : "bg-gradient-to-r from-purple-500 to-pink-500"
                }`}
              >
                {message.sender === "user" ? (
                  <User className="w-4 h-4 text-white" />
                ) : (
                  <Bot className="w-4 h-4 text-white" />
                )}
              </div>
              <div
                className={`flex-1 max-w-[75%] ${
                  message.sender === "user" ? "items-end" : "items-start"
                } flex flex-col`}
              >
                <div
                  className={`rounded-2xl px-4 py-2 ${
                    message.sender === "user"
                      ? "bg-amber-500 text-white rounded-tr-sm"
                      : "bg-white border border-gray-200 rounded-tl-sm"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                </div>
                <span className="text-xs text-gray-400 mt-1 px-1">
                  {message.timestamp.toLocaleTimeString("fr-FR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </motion.div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Quick questions */}
      {messages.length <= 2 && (
        <div className="px-4 pb-2 max-w-lg mx-auto w-full">
          <p className="text-xs text-gray-500 mb-2">Questions rapides :</p>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {QUICK_QUESTIONS.map((question, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickQuestion(question)}
                className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs whitespace-nowrap hover:border-purple-300 transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-gray-200 bg-white p-4 pb-20">
        <div className="max-w-lg mx-auto flex gap-2">
          <Input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Posez votre question..."
            className="flex-1"
          />
          <Button
            onClick={sendMessage}
            size="icon"
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
