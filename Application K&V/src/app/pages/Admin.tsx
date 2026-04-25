import { useState, useEffect } from "react";
import { ArrowLeft, Plus, Trash2, Edit3, Save, X } from "lucide-react";
import { Link } from "react-router";
import { defaultProducts, defaultVideos } from "../lib/defaultData";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export function Admin() {
  const [activeTab, setActiveTab] = useState<"products" | "videos">("products");

  const [products, setProducts] = useState<any[]>([]);
  const [videos, setVideos] = useState<any[]>([]);

  useEffect(() => {
    const savedProducts = localStorage.getItem("curlytex_products");
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(defaultProducts);
      localStorage.setItem("curlytex_products", JSON.stringify(defaultProducts));
    }

    const savedVideos = localStorage.getItem("curlytex_videos");
    if (savedVideos) {
      setVideos(JSON.parse(savedVideos));
    } else {
      setVideos(defaultVideos);
      localStorage.setItem("curlytex_videos", JSON.stringify(defaultVideos));
    }
  }, []);

  const saveProducts = (newProducts: any[]) => {
    setProducts(newProducts);
    localStorage.setItem("curlytex_products", JSON.stringify(newProducts));
  };

  const saveVideos = (newVideos: any[]) => {
    setVideos(newVideos);
    localStorage.setItem("curlytex_videos", JSON.stringify(newVideos));
  };

  const addProduct = () => {
    const newProduct = {
      id: Date.now(),
      name: "Nouveau produit",
      brand: "Marque",
      price: 10.0,
      image: "https://images.unsplash.com/photo-1593560368921-9b9fd9e5841f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwaGFpciUyMHByb2R1Y3RzJTIwZWNvJTIwb3JnYW5pY3xlbnwxfHx8fDE3NzE2ODk0MzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 5.0,
      reviews: 0,
      distance: 1.0,
      hairTypes: ["3A"],
      eco: false,
      bio: false,
      store: "Boutique en ligne",
    };
    saveProducts([newProduct, ...products]);
  };

  const updateProduct = (id: number, field: string, value: any) => {
    const updated = products.map((p) => (p.id === id ? { ...p, [field]: value } : p));
    saveProducts(updated);
  };

  const removeProduct = (id: number) => {
    saveProducts(products.filter((p) => p.id !== id));
  };

  const addVideo = () => {
    const newVideo = {
      id: Date.now(),
      image: "https://images.unsplash.com/photo-1508204152195-1ce799200f89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXJseSUyMGhhaXIlMjBibGFjayUyMHdvbWFuJTIwbmF0dXJhbHxlbnwxfHx8fDE3NzE2ODk0MzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      username: "@nouveau_createur",
      description: "Tutoriel coiffure...",
      likes: 0,
      comments: 0,
      hairType: "3B",
    };
    saveVideos([newVideo, ...videos]);
  };

  const updateVideo = (id: number, field: string, value: any) => {
    const updated = videos.map((v) => (v.id === id ? { ...v, [field]: value } : v));
    saveVideos(updated);
  };

  const removeVideo = (id: number) => {
    saveVideos(videos.filter((v) => v.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 p-4">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/profile" className="text-gray-500 hover:text-gray-900">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <h1 className="text-xl font-bold">Mode Administrateur</h1>
          </div>
        </div>
        <div className="max-w-lg mx-auto flex gap-4 mt-6">
          <button
            onClick={() => setActiveTab("products")}
            className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "products"
                ? "border-purple-600 text-purple-600"
                : "border-transparent text-gray-500"
            }`}
          >
            Boutique (Produits)
          </button>
          <button
            onClick={() => setActiveTab("videos")}
            className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "videos"
                ? "border-purple-600 text-purple-600"
                : "border-transparent text-gray-500"
            }`}
          >
            Inspirations (Vidéos)
          </button>
        </div>
      </div>

      <div className="max-w-lg mx-auto p-4 mt-4">
        {activeTab === "products" && (
          <div className="space-y-6">
            <Button onClick={addProduct} className="w-full mb-6 bg-purple-600 hover:bg-purple-700">
              <Plus className="w-4 h-4 mr-2" /> Ajouter un produit
            </Button>
            
            {products.map((p) => (
              <div key={p.id} className="bg-white p-4 rounded-xl border shadow-sm flex flex-col gap-3 relative">
                <button
                  onClick={() => removeProduct(p.id)}
                  className="absolute top-4 right-4 text-red-500 hover:bg-red-50 p-1 rounded"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                <div className="grid grid-cols-1 gap-3 pr-10">
                  <div>
                    <label className="text-xs font-medium text-gray-500">Nom du produit</label>
                    <Input
                      value={p.name}
                      onChange={(e) => updateProduct(p.id, "name", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-gray-500">Marque</label>
                      <Input
                        value={p.brand}
                        onChange={(e) => updateProduct(p.id, "brand", e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500">Prix ($ CAD)</label>
                      <Input
                        type="number"
                        value={p.price}
                        onChange={(e) => updateProduct(p.id, "price", parseFloat(e.target.value))}
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500">Image URL</label>
                    <Input
                      value={p.image}
                      onChange={(e) => updateProduct(p.id, "image", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500">Boutique (Québec)</label>
                    <Input
                      value={p.store}
                      onChange={(e) => updateProduct(p.id, "store", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500">Types de cheveux (séparés par des virgules)</label>
                    <Input
                      value={p.hairTypes.join(", ")}
                      onChange={(e) => updateProduct(p.id, "hairTypes", e.target.value.split(",").map(s => s.trim()))}
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "videos" && (
          <div className="space-y-6">
            <Button onClick={addVideo} className="w-full mb-6 bg-purple-600 hover:bg-purple-700">
              <Plus className="w-4 h-4 mr-2" /> Ajouter une vidéo
            </Button>
            
            {videos.map((v) => (
              <div key={v.id} className="bg-white p-4 rounded-xl border shadow-sm flex flex-col gap-3 relative">
                <button
                  onClick={() => removeVideo(v.id)}
                  className="absolute top-4 right-4 text-red-500 hover:bg-red-50 p-1 rounded"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                <div className="grid grid-cols-1 gap-3 pr-10">
                  <div>
                    <label className="text-xs font-medium text-gray-500">Utilisateur</label>
                    <Input
                      value={v.username}
                      onChange={(e) => updateVideo(v.id, "username", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500">Description</label>
                    <Input
                      value={v.description}
                      onChange={(e) => updateVideo(v.id, "description", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500">Miniature (Image URL)</label>
                    <Input
                      value={v.image}
                      onChange={(e) => updateVideo(v.id, "image", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500">Type de cheveux</label>
                    <Input
                      value={v.hairType}
                      onChange={(e) => updateVideo(v.id, "hairType", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
