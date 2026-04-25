import { useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Star, ThumbsUp, MessageSquare, Plus, ChevronLeft } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { toast } from "sonner";
import { motion } from "motion/react";

interface Review {
  id: number;
  username: string;
  avatar: string;
  hairType: string;
  productName: string;
  rating: number;
  title: string;
  content: string;
  likes: number;
  comments: number;
  date: string;
  helpful: boolean;
}

const INITIAL_REVIEWS: Review[] = [
  {
    id: 1,
    username: "Sophie M.",
    avatar: "https://images.unsplash.com/photo-1508204152195-1ce799200f89?w=100&h=100&fit=crop",
    hairType: "4C",
    productName: "Masque Hydratant Intense - CurlyLove",
    rating: 5,
    title: "Révolution pour mes cheveux !",
    content: "Ce masque a complètement transformé mes cheveux 4C. Après 3 semaines d'utilisation, mes boucles sont définies, hydratées et brillantes. Je l'utilise 2 fois par semaine et je le laisse poser 30 minutes.",
    likes: 45,
    comments: 12,
    date: "2026-02-15",
    helpful: true,
  },
  {
    id: 2,
    username: "Amina K.",
    avatar: "https://images.unsplash.com/photo-1710089257626-9688aa5eca85?w=100&h=100&fit=crop",
    hairType: "3B",
    productName: "Gel Définition Boucles - EcoHair",
    rating: 4,
    title: "Bonne tenue sans effet carton",
    content: "J'apprécie ce gel pour sa composition naturelle. Il définit bien les boucles sans les rendre rigides. Seul bémol : il faut utiliser une bonne quantité pour un résultat optimal.",
    likes: 32,
    comments: 8,
    date: "2026-02-18",
    helpful: false,
  },
  {
    id: 3,
    username: "Léa B.",
    avatar: "https://images.unsplash.com/photo-1612690207805-a3c172ea6e8c?w=100&h=100&fit=crop",
    hairType: "2C",
    productName: "Huile de Coco Vierge - PureNature",
    rating: 5,
    title: "Indispensable dans ma routine",
    content: "Cette huile est parfaite pour le pré-shampoing. Elle nourrit en profondeur sans alourdir mes ondulations. L'odeur est agréable et la texture légère. Je recommande !",
    likes: 67,
    comments: 15,
    date: "2026-02-10",
    helpful: true,
  },
  {
    id: 4,
    username: "Fatou D.",
    avatar: "https://images.unsplash.com/photo-1508204152195-1ce799200f89?w=100&h=100&fit=crop",
    hairType: "4A",
    productName: "Leave-in Conditioner Bio - TextureLab",
    rating: 5,
    title: "Démêlage facilité !",
    content: "Mes cheveux sont beaucoup plus faciles à démêler depuis que j'utilise ce leave-in. Il hydrate sans laisser de résidus. Parfait pour le wash and go.",
    likes: 54,
    comments: 10,
    date: "2026-02-12",
    helpful: true,
  },
];

export function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem("productReviews");
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });
  const [likedReviews, setLikedReviews] = useState<Set<number>>(new Set());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Form state
  const [newReviewProduct, setNewReviewProduct] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewTitle, setNewReviewTitle] = useState("");
  const [newReviewContent, setNewReviewContent] = useState("");

  const handleLike = (reviewId: number) => {
    setLikedReviews((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(reviewId)) {
        newSet.delete(reviewId);
      } else {
        newSet.add(reviewId);
      }
      return newSet;
    });

    setReviews((prev) =>
      prev.map((review) => {
        if (review.id === reviewId) {
          return {
            ...review,
            likes: likedReviews.has(reviewId) ? review.likes - 1 : review.likes + 1,
          };
        }
        return review;
      })
    );
  };

  const handleSubmitReview = () => {
    if (!newReviewProduct || !newReviewTitle || !newReviewContent) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }

    const hairType = localStorage.getItem("hairType") || "Non défini";

    const newReview: Review = {
      id: reviews.length + 1,
      username: "Moi",
      avatar: "https://images.unsplash.com/photo-1508204152195-1ce799200f89?w=100&h=100&fit=crop",
      hairType,
      productName: newReviewProduct,
      rating: newReviewRating,
      title: newReviewTitle,
      content: newReviewContent,
      likes: 0,
      comments: 0,
      date: new Date().toISOString().split("T")[0],
      helpful: false,
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem("productReviews", JSON.stringify(updatedReviews));

    // Reset form
    setNewReviewProduct("");
    setNewReviewRating(5);
    setNewReviewTitle("");
    setNewReviewContent("");
    setIsDialogOpen(false);

    toast.success("Avis publié avec succès !");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-lg mx-auto p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Link to="/">
                <Button variant="ghost" size="icon">
                  <ChevronLeft className="w-5 h-5" />
                </Button>
              </Link>
              <h1 className="text-2xl font-bold">Avis Communauté</h1>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="bg-gradient-to-r from-purple-500 to-pink-500">
                  <Plus className="w-4 h-4 mr-1" />
                  Avis
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Partager votre avis</DialogTitle>
                  <DialogDescription>
                    Partagez votre expérience avec la communauté CurlyTex.
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4 mt-4">
                  <div>
                    <Label htmlFor="product">Nom du produit</Label>
                    <Input
                      id="product"
                      value={newReviewProduct}
                      onChange={(e) => setNewReviewProduct(e.target.value)}
                      placeholder="Ex: Shampoing Doux Bio - NatureCurls"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Note</Label>
                    <div className="flex gap-2 mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setNewReviewRating(star)}
                          className="transition-transform hover:scale-110"
                        >
                          <Star
                            className={`w-8 h-8 ${
                              star <= newReviewRating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="title">Titre de l'avis</Label>
                    <Input
                      id="title"
                      value={newReviewTitle}
                      onChange={(e) => setNewReviewTitle(e.target.value)}
                      placeholder="Résumez votre expérience"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="content">Votre avis détaillé</Label>
                    <Textarea
                      id="content"
                      value={newReviewContent}
                      onChange={(e) => setNewReviewContent(e.target.value)}
                      placeholder="Partagez votre expérience avec ce produit..."
                      className="mt-2"
                      rows={4}
                    />
                  </div>

                  <Button onClick={handleSubmitReview} className="w-full">
                    Publier l'avis
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <p className="text-sm text-gray-600">
            {reviews.length} avis partagés par la communauté
          </p>
        </div>
      </div>

      {/* Reviews list */}
      <div className="max-w-lg mx-auto p-4 space-y-4 pb-24">
        {reviews.map((review) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-200"
          >
            {/* User info */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <ImageWithFallback
                  src={review.avatar}
                  alt={review.username}
                  className="w-10 h-10 rounded-full object-cover"
                  fallback="user"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm">{review.username}</p>
                    <Badge variant="secondary" className="text-xs">
                      {review.hairType}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-500">
                    {new Date(review.date).toLocaleDateString("fr-FR")}
                  </p>
                </div>
              </div>
            </div>

            {/* Product and rating */}
            <div className="mb-3">
              <p className="font-medium text-sm text-gray-700 mb-1">
                {review.productName}
              </p>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= review.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Review content */}
            <div className="mb-3">
              <h4 className="font-semibold mb-1">{review.title}</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                {review.content}
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => handleLike(review.id)}
                className={`flex items-center gap-1.5 text-sm ${
                  likedReviews.has(review.id) ? "text-purple-600" : "text-gray-500"
                }`}
              >
                <ThumbsUp
                  className={`w-4 h-4 ${
                    likedReviews.has(review.id) ? "fill-purple-600" : ""
                  }`}
                />
                <span>{review.likes}</span>
              </motion.button>

              <button className="flex items-center gap-1.5 text-sm text-gray-500">
                <MessageSquare className="w-4 h-4" />
                <span>{review.comments}</span>
              </button>

              {review.helpful && (
                <Badge className="ml-auto bg-green-100 text-green-700 text-xs">
                  Utile
                </Badge>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
