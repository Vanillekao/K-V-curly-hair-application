import { useState, useEffect } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { BottomNav } from "../components/BottomNav";
import { Search, SlidersHorizontal, Leaf, MapPin, Star, Heart } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet";
import { Slider } from "../components/ui/slider";
import { Badge } from "../components/ui/badge";
import { motion } from "motion/react";
import { defaultProducts } from "../lib/defaultData";

export function Products() {
  const [products, setProducts] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState([0, 50]);
  const [maxDistance, setMaxDistance] = useState(5);
  const [showEcoOnly, setShowEcoOnly] = useState(false);
  const [showBioOnly, setShowBioOnly] = useState(false);
  const [hairTypeFilter, setHairTypeFilter] = useState("all");
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  useEffect(() => {
    const saved = localStorage.getItem("curlytex_products");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length < 10) {
        setProducts(defaultProducts);
        localStorage.setItem("curlytex_products", JSON.stringify(defaultProducts));
      } else {
        setProducts(parsed);
      }
    } else {
      setProducts(defaultProducts);
      localStorage.setItem("curlytex_products", JSON.stringify(defaultProducts));
    }
  }, []);

  const userHairType = localStorage.getItem("hairType") || "";

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesDistance = product.distance <= maxDistance;
    const matchesEco = !showEcoOnly || product.eco;
    const matchesBio = !showBioOnly || product.bio;
    const matchesHairType = hairTypeFilter === "all" || product.hairTypes.includes(hairTypeFilter);

    return matchesSearch && matchesPrice && matchesDistance && matchesEco && matchesBio && matchesHairType;
  });

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-lg mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">Produits Recommandés</h1>
          
          {/* Search bar */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Rechercher des produits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <SlidersHorizontal className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent aria-describedby={undefined}>
                <SheetHeader>
                  <SheetTitle>Filtres</SheetTitle>
                </SheetHeader>
                
                <div className="space-y-6 mt-6">
                  {/* Price range */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Budget: {priceRange[0]}$ - {priceRange[1]}$
                    </label>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={50}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  {/* Distance */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Distance max: {maxDistance} km
                    </label>
                    <Slider
                      value={[maxDistance]}
                      onValueChange={(v) => setMaxDistance(v[0])}
                      max={10}
                      step={0.5}
                      className="w-full"
                    />
                  </div>

                  {/* Hair Type */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Type de cheveux</label>
                    <select
                      value={hairTypeFilter}
                      onChange={(e) => setHairTypeFilter(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                    >
                      <option value="all">Tous les types</option>
                      <option value="2A">2A (Ondulés)</option>
                      <option value="2B">2B (Ondulés)</option>
                      <option value="2C">2C (Ondulés)</option>
                      <option value="3A">3A (Bouclés)</option>
                      <option value="3B">3B (Bouclés)</option>
                      <option value="3C">3C (Bouclés)</option>
                      <option value="4A">4A (Crépus)</option>
                      <option value="4B">4B (Crépus)</option>
                      <option value="4C">4C (Crépus)</option>
                    </select>
                  </div>

                  {/* Eco/Bio filters */}
                  <div className="space-y-3">
                    <Button
                      variant={showEcoOnly ? "default" : "outline"}
                      onClick={() => setShowEcoOnly(!showEcoOnly)}
                      className="w-full justify-start"
                    >
                      <Leaf className="w-4 h-4 mr-2" />
                      Écologique uniquement
                    </Button>
                    
                    <Button
                      variant={showBioOnly ? "default" : "outline"}
                      onClick={() => setShowBioOnly(!showBioOnly)}
                      className="w-full justify-start"
                    >
                      <Leaf className="w-4 h-4 mr-2" />
                      Biologique uniquement
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {userHairType && (
            <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
              <span>Adapté pour cheveux type</span>
              <Badge variant="secondary">{userHairType}</Badge>
            </div>
          )}
        </div>
      </div>

      {/* Products grid */}
      <div className="max-w-lg mx-auto p-4">
        <div className="grid grid-cols-1 gap-4">
          {filteredProducts.map((product) => {
            const isCompatible = userHairType && product.hairTypes.includes(userHairType);
            
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200"
              >
                <div className="flex gap-4 p-4">
                  <div className="relative">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-24 h-24 object-cover rounded-lg"
                      fallback="image"
                    />
                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      onClick={() => toggleFavorite(product.id)}
                      className="absolute -top-2 -right-2 bg-white rounded-full p-1.5 shadow-md"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          favorites.has(product.id)
                            ? "fill-red-500 text-red-500"
                            : "text-gray-400"
                        }`}
                      />
                    </motion.button>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <h3 className="font-semibold text-gray-900 truncate">
                          {product.name}
                        </h3>
                        <p className="text-sm text-gray-500">{product.brand}</p>
                      </div>
                      <span className="font-bold text-green-600 whitespace-nowrap">
                        {product.price.toFixed(2)}$
                      </span>
                    </div>

                    <div className="flex items-center gap-1 mb-2">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-sm text-gray-500">
                        ({product.reviews})
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {product.eco && (
                        <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                          Éco
                        </Badge>
                      )}
                      {product.bio && (
                        <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 text-xs">
                          Bio
                        </Badge>
                      )}
                      {isCompatible && (
                        <Badge className="bg-purple-100 text-purple-700 text-xs">
                          Compatible
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-start gap-1 text-xs text-gray-500">
                      <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0" />
                      <span className="truncate">
                        {product.store} {product.distance > 0 ? `• ${product.distance} km` : "• En ligne"}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Aucun produit trouvé</p>
            <p className="text-sm text-gray-400 mt-2">
              Essayez d'ajuster vos filtres
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
