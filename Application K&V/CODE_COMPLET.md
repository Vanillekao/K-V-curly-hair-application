## 📁 Structure du projet

|-- app
|   |-- App.tsx
|   |-- components
|   |   |-- BottomNav.tsx
|   |   |-- ProtectedRoute.tsx
|   |   |-- figma
|   |   |   `-- ImageWithFallback.tsx |   |   `-- ui
|   |       |-- accordion.tsx
|   |       |-- alert-dialog.tsx
|   |       |-- alert.tsx
|   |       |-- aspect-ratio.tsx
|   |       |-- avatar.tsx
|   |       |-- badge.tsx
|   |       |-- breadcrumb.tsx
|   |       |-- button.tsx
|   |       |-- calendar.tsx
|   |       |-- card.tsx
|   |       |-- carousel.tsx
|   |       |-- chart.tsx
|   |       |-- checkbox.tsx
|   |       |-- collapsible.tsx
|   |       |-- command.tsx
|   |       |-- context-menu.tsx
|   |       |-- dialog.tsx
|   |       |-- drawer.tsx
|   |       |-- dropdown-menu.tsx
|   |       |-- form.tsx
|   |       |-- hover-card.tsx
|   |       |-- input-otp.tsx
|   |       |-- input.tsx
|   |       |-- label.tsx
|   |       |-- menubar.tsx
|   |       |-- navigation-menu.tsx
|   |       |-- pagination.tsx
|   |       |-- popover.tsx
|   |       |-- progress.tsx
|   |       |-- radio-group.tsx
|   |       |-- resizable.tsx
|   |       |-- scroll-area.tsx
|   |       |-- select.tsx
|   |       |-- separator.tsx
|   |       |-- sheet.tsx
|   |       |-- sidebar.tsx
|   |       |-- skeleton.tsx
|   |       |-- slider.tsx
|   |       |-- sonner.tsx
|   |       |-- switch.tsx
|   |       |-- table.tsx
|   |       |-- tabs.tsx
|   |       |-- textarea.tsx
|   |       |-- toggle-group.tsx
|   |       |-- toggle.tsx
|   |       |-- tooltip.tsx
|   |       |-- use-mobile.ts
|   |       `-- utils.ts |   |-- lib |   |   `-- defaultData.ts
|   |-- pages
|   |   |-- Admin.tsx
|   |   |-- Calendar.tsx
|   |   |-- Chatbot.tsx
|   |   |-- Home.tsx
|   |   |-- Login.tsx
|   |   |-- Products.tsx
|   |   |-- Profile.tsx
|   |   |-- Quiz.tsx
|   |   |-- Reviews.tsx
|   |   |-- Scanner.tsx
|   |   `-- VideoFeed.tsx |   `-- routes.tsx
`-- styles |-- fonts.css |-- index.css |-- tailwind.css `-- theme.css

7 directories, 69 files

\---

## 📄 TOUS LES FICHIERS DE CODE

### 📄 `src/app/App.tsx`

```typescript
import { RouterProvider } from "react-router";
import { router } from "./routes";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  );
}
```

\---

### 📄 `src/app/routes.tsx`

```typescript
import { createBrowserRouter, Navigate } from "react-router";
import { Login } from "./pages/Login";
import { Home } from "./pages/Home";
import { Quiz } from "./pages/Quiz";
import { Scanner } from "./pages/Scanner";
import { Products } from "./pages/Products";
import { Calendar } from "./pages/Calendar";
import { Chatbot } from "./pages/Chatbot";
import { Reviews } from "./pages/Reviews";
import { Profile } from "./pages/Profile";
import { VideoFeed } from "./pages/VideoFeed";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Admin } from "./pages/Admin";

export const router = createBrowserRouter(\\\[
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    ),
  },
  {
    path: "/videos",
    element: (
      <ProtectedRoute>
        <VideoFeed />
      </ProtectedRoute>
    ),
  },
  {
    path: "/quiz",
    element: (
      <ProtectedRoute>
        <Quiz />
      </ProtectedRoute>
    ),
  },
  {
    path: "/scanner",
    element: (
      <ProtectedRoute>
        <Scanner />
      </ProtectedRoute>
    ),
  },
  {
    path: "/products",
    element: (
      <ProtectedRoute>
        <Products />
      </ProtectedRoute>
    ),
  },
  {
    path: "/calendar",
    element: (
      <ProtectedRoute>
        <Calendar />
      </ProtectedRoute>
    ),
  },
  {
    path: "/chatbot",
    element: (
      <ProtectedRoute>
        <Chatbot />
      </ProtectedRoute>
    ),
  },
  {
    path: "/reviews",
    element: (
      <ProtectedRoute>
        <Reviews />
      </ProtectedRoute>
    ),
  },
  {
    path: "/profile",
    element: (
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <Admin />
      </ProtectedRoute>
    ),
  },
  {
    path: "\\\*",
    element: <Navigate to="/" replace />,
  },
]);```

---

### 📄 `src/app/pages/Admin.tsx`

```typescript
import { useState, useEffect } from "react";
import { ArrowLeft, Plus, Trash2, Edit3, Save, X } from "lucide-react";
import { Link } from "react-router";
import { defaultProducts, defaultVideos } from "../lib/defaultData";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export function Admin() {
  const \\\[activeTab, setActiveTab] = useState<"products" | "videos">("products");

  const \\\[products, setProducts] = useState<any\\\[]>(\\\[]);
  const \\\[videos, setVideos] = useState<any\\\[]>(\\\[]);

  useEffect(() => {
    const savedProducts = localStorage.getItem("curlytex\\\_products");
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(defaultProducts);
      localStorage.setItem("curlytex\\\_products", JSON.stringify(defaultProducts));
    }

    const savedVideos = localStorage.getItem("curlytex\\\_videos");
    if (savedVideos) {
      setVideos(JSON.parse(savedVideos));
    } else {
      setVideos(defaultVideos);
      localStorage.setItem("curlytex\\\_videos", JSON.stringify(defaultVideos));
    }
  }, \\\[]);

  const saveProducts = (newProducts: any\\\[]) => {
    setProducts(newProducts);
    localStorage.setItem("curlytex\\\_products", JSON.stringify(newProducts));
  };

  const saveVideos = (newVideos: any\\\[]) => {
    setVideos(newVideos);
    localStorage.setItem("curlytex\\\_videos", JSON.stringify(newVideos));
  };

  const addProduct = () => {
    const newProduct = {
      id: Date.now(),
      name: "Nouveau produit",
      brand: "Marque",
      price: 10.0,
      image: "https://images.unsplash.com/photo-1593560368921-9b9fd9e5841f?crop=entropy\\\&cs=tinysrgb\\\&fit=max\\\&fm=jpg\\\&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwaGFpciUyMHByb2R1Y3RzJTIwZWNvJTIwb3JnYW5pY3xlbnwxfHx8fDE3NzE2ODk0MzF8MA\\\&ixlib=rb-4.1.0\\\&q=80\\\&w=1080\\\&utm\\\_source=figma\\\&utm\\\_medium=referral",
      rating: 5.0,
      reviews: 0,
      distance: 1.0,
      hairTypes: \\\["3A"],
      eco: false,
      bio: false,
      store: "Boutique en ligne",
    };
    saveProducts(\\\[newProduct, ...products]);
  };

  const updateProduct = (id: number, field: string, value: any) => {
    const updated = products.map((p) => (p.id === id ? { ...p, \\\[field]: value } : p));
    saveProducts(updated);
  };

  const removeProduct = (id: number) => {
    saveProducts(products.filter((p) => p.id !== id));
  };

  const addVideo = () => {
    const newVideo = {
      id: Date.now(),
      image: "https://images.unsplash.com/photo-1508204152195-1ce799200f89?crop=entropy\\\&cs=tinysrgb\\\&fit=max\\\&fm=jpg\\\&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXJseSUyMGhhaXIlMjBibGFjayUyMHdvbWFuJTIwbmF0dXJhbHxlbnwxfHx8fDE3NzE2ODk0MzB8MA\\\&ixlib=rb-4.1.0\\\&q=80\\\&w=1080\\\&utm\\\_source=figma\\\&utm\\\_medium=referral",
      username: "@nouveau\\\_createur",
      description: "Tutoriel coiffure...",
      likes: 0,
      comments: 0,
      hairType: "3B",
    };
    saveVideos(\\\[newVideo, ...videos]);
  };

  const updateVideo = (id: number, field: string, value: any) => {
    const updated = videos.map((v) => (v.id === id ? { ...v, \\\[field]: value } : v));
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
        {activeTab === "products" \\\&\\\& (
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

        {activeTab === "videos" \\\&\\\& (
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
```

\---

### 📄 `src/app/pages/Calendar.tsx`

```typescript
import { useState } from "react";
import { BottomNav } from "../components/BottomNav";
import { ChevronLeft, ChevronRight, Plus, Droplet, Wind, Sparkles } from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { toast } from "sonner";
import { motion } from "motion/react";

interface HairEvent {
  date: string;
  type: "wash" | "treatment" | "style" | "frizz" | "good";
  notes: string;
}

const MONTHS = \\\[
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
];

const EVENT\\\_TYPES = \\\[
  { value: "wash", label: "Wash Day", icon: Droplet, color: "bg-blue-500" },
  { value: "treatment", label: "Soin Profond", icon: Sparkles, color: "bg-purple-500" },
  { value: "style", label: "Coiffure", icon: Sparkles, color: "bg-pink-500" },
  { value: "frizz", label: "Frisottis", icon: Wind, color: "bg-orange-500" },
  { value: "good", label: "Good Hair Day", icon: Sparkles, color: "bg-green-500" },
];

export function Calendar() {
  const \\\[currentDate, setCurrentDate] = useState(new Date());
  const \\\[events, setEvents] = useState<HairEvent\\\[]>(() => {
    const saved = localStorage.getItem("hairEvents");
    return saved ? JSON.parse(saved) : \\\[];
  });
  const \\\[selectedDate, setSelectedDate] = useState<Date | null>(null);
  const \\\[newEventType, setNewEventType] = useState<string>("wash");
  const \\\[newEventNotes, setNewEventNotes] = useState("");

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startingDayOfWeek = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1));
  };

  const getEventsForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.filter((event) => event.date === dateStr);
  };

  const addEvent = () => {
    if (!selectedDate) return;

    const dateStr = `${selectedDate.getFullYear()}-${String(
      selectedDate.getMonth() + 1
    ).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`;

    const newEvent: HairEvent = {
      date: dateStr,
      type: newEventType as any,
      notes: newEventNotes,
    };

    const updatedEvents = \\\[...events, newEvent];
    setEvents(updatedEvents);
    localStorage.setItem("hairEvents", JSON.stringify(updatedEvents));

    setNewEventNotes("");
    setSelectedDate(null);
    toast.success("Événement ajouté !");
  };

  const days = \\\[];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(<div key={`empty-${i}`} className="aspect-square" />);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dayEvents = getEventsForDate(day);
    const isToday =
      day === new Date().getDate() \\\&\\\&
      month === new Date().getMonth() \\\&\\\&
      year === new Date().getFullYear();

    days.push(
      <motion.button
        key={day}
        whileTap={{ scale: 0.95 }}
        onClick={() => setSelectedDate(new Date(year, month, day))}
        className={`aspect-square rounded-lg border-2 flex flex-col items-center justify-center relative ${
          isToday
            ? "border-amber-500 bg-amber-50"
            : "border-gray-200 hover:border-gray-300 bg-white"
        }`}
      >
        <span className={`text-sm font-medium ${isToday ? "text-amber-600" : ""}`}>
          {day}
        </span>
        {dayEvents.length > 0 \\\&\\\& (
          <div className="flex gap-0.5 mt-1">
            {dayEvents.slice(0, 3).map((event, idx) => {
              const eventType = EVENT\\\_TYPES.find((t) => t.value === event.type);
              return (
                <div
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full ${eventType?.color || "bg-gray-400"}`}
                />
              );
            })}
          </div>
        )}
      </motion.button>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pb-20">
      {/\\\* Header \\\*/}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-lg mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">Calendrier Capillaire</h1>
          
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="icon" onClick={goToPreviousMonth}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <h2 className="text-xl font-semibold">
              {MONTHS\\\[month]} {year}
            </h2>
            <Button variant="ghost" size="icon" onClick={goToNextMonth}>
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto p-4">
        {/\\\* Legend \\\*/}
        <div className="bg-white rounded-xl p-4 mb-4 shadow-sm">
          <h3 className="font-semibold mb-3 text-sm">Légende :</h3>
          <div className="flex flex-wrap gap-2">
            {EVENT\\\_TYPES.map((type) => (
              <div key={type.value} className="flex items-center gap-1.5">
                <div className={`w-3 h-3 rounded-full ${type.color}`} />
                <span className="text-xs text-gray-600">{type.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/\\\* Calendar grid \\\*/}
        <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
          <div className="grid grid-cols-7 gap-2 mb-2">
            {\\\["D", "L", "M", "M", "J", "V", "S"].map((day, i) => (
              <div key={i} className="text-center text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">{days}</div>
        </div>

        {/\\\* Add event dialog \\\*/}
        <Dialog open={selectedDate !== null} onOpenChange={(open) => !open \\\&\\\& setSelectedDate(null)}>
          <DialogContent aria-describedby={undefined}>
            <DialogHeader>
              <DialogTitle>
                Ajouter un événement - {selectedDate?.toLocaleDateString("fr-FR")}
              </DialogTitle>
              <DialogDescription>
                Remplissez les détails ci-dessous pour ajouter un événement à votre calendrier.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 mt-4">
              <div>
                <Label>Type d'événement</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {EVENT\\\_TYPES.map((type) => {
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.value}
                        onClick={() => setNewEventType(type.value)}
                        className={`p-3 rounded-lg border-2 flex items-center gap-2 text-sm ${
                          newEventType === type.value
                            ? "border-amber-500 bg-amber-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {type.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Notes (optionnel)</Label>
                <Textarea
                  id="notes"
                  value={newEventNotes}
                  onChange={(e) => setNewEventNotes(e.target.value)}
                  placeholder="Produits utilisés, résultats, observations..."
                  className="mt-2"
                  rows={3}
                />
              </div>

              <Button onClick={addEvent} className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Ajouter l'événement
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/\\\* Recent events \\\*/}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-3">Événements récents</h3>
          {events.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">
              Aucun événement enregistré. Cliquez sur une date pour commencer !
            </p>
          ) : (
            <div className="space-y-3">
              {events
                .slice()
                .reverse()
                .slice(0, 5)
                .map((event, idx) => {
                  const eventType = EVENT\\\_TYPES.find((t) => t.value === event.type);
                  const Icon = eventType?.icon || Sparkles;
                  return (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
                    >
                      <div className={`p-2 rounded-full ${eventType?.color || "bg-gray-500"}`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-sm">{eventType?.label}</span>
                          <span className="text-xs text-gray-500">
                            {new Date(event.date).toLocaleDateString("fr-FR")}
                          </span>
                        </div>
                        {event.notes \\\&\\\& (
                          <p className="text-sm text-gray-600">{event.notes}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
```

\---

### 📄 `src/app/pages/Chatbot.tsx`

```typescript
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

const BOT\\\_RESPONSES: Record<string, string> = {
  bonjour: "Bonjour ! 👋 Je suis votre assistant capillaire personnel. Comment puis-je vous aider avec vos cheveux texturés aujourd'hui ?",
  routine: "Pour une routine optimale, je recommande : \\\\n\\\\n1. Pré-shampoing avec de l'huile de coco\\\\n2. Shampoing doux sans sulfates\\\\n3. Après-shampoing démêlant\\\\n4. Masque hydratant profond (1x/semaine)\\\\n5. Leave-in conditioner\\\\n6. Gel ou crème coiffante\\\\n\\\\nAdaptez selon votre type de cheveux !",
  "wash day": "Pour un wash day réussi :\\\\n\\\\n✨ Étape 1: Démêlez avec les doigts ou un peigne à dents larges\\\\n✨ Étape 2: Shampoing sur cuir chevelu\\\\n✨ Étape 3: Après-shampoing sur les longueurs\\\\n✨ Étape 4: Appliquez vos produits coiffants sur cheveux mouillés\\\\n✨ Étape 5: Séchez à l'air libre ou avec un diffuseur",
  frisottis: "Pour contrôler les frisottis :\\\\n\\\\n💧 Hydratez régulièrement\\\\n💧 Utilisez un gel ou une crème anti-frisottis\\\\n💧 Séchez avec une serviette en microfibre\\\\n💧 Ne touchez pas vos cheveux une fois secs\\\\n💧 Dormez avec un bonnet en satin",
  produits: "Les ingrédients à privilégier :\\\\n\\\\n✅ Beurre de karité\\\\n✅ Huile de coco/jojoba/argan\\\\n✅ Aloe vera\\\\n✅ Glycérine\\\\n\\\\nÀ éviter :\\\\n❌ Sulfates\\\\n❌ Silicones non solubles\\\\n❌ Alcools asséchants\\\\n❌ Parabènes",
  démêlage: "Pour démêler sans casse :\\\\n\\\\n1. Toujours démêler sur cheveux mouillés et enduits d'après-shampoing\\\\n2. Commencez par les pointes\\\\n3. Remontez progressivement vers les racines\\\\n4. Utilisez vos doigts ou un peigne à dents larges\\\\n5. Soyez patient et doux !",
};

const QUICK\\\_QUESTIONS = \\\[
  "Comment créer ma routine ?",
  "Conseils pour le wash day",
  "Réduire les frisottis",
  "Quels produits utiliser ?",
  "Comment démêler ?",
];

export function Chatbot() {
  const \\\[messages, setMessages] = useState<Message\\\[]>(() => {
    const saved = localStorage.getItem("chatMessages");
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
      }));
    }
    return \\\[
      {
        id: 1,
        text: "Bonjour ! Je suis CurlyBot, votre assistant capillaire spécialisé en cheveux texturés. Posez-moi vos questions ! 💇‍♀️✨",
        sender: "bot" as const,
        timestamp: new Date(),
      },
    ];
  });
  const \\\[inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, \\\[messages]);

  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(messages));
  }, \\\[messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Check for keywords
    for (const \\\[keyword, response] of Object.entries(BOT\\\_RESPONSES)) {
      if (lowerMessage.includes(keyword)) {
        return response;
      }
    }

    // Check for hair type questions
    if (lowerMessage.includes("type") \\\&\\\& lowerMessage.includes("cheveux")) {
      return "Pour déterminer votre type de cheveux, je vous recommande de faire notre quiz interactif ! Vous pouvez y accéder depuis votre profil. Il analyse la forme de vos boucles, votre porosité et votre densité capillaire pour vous donner une classification précise (2A-4C).";
    }

    if (lowerMessage.includes("huile")) {
      return "Les meilleures huiles pour cheveux texturés :\\\\n\\\\n🌿 Huile de coco : pénètre la fibre, hydrate\\\\n🌿 Huile de jojoba : équilibre le sébum\\\\n🌿 Huile d'argan : nutrition et brillance\\\\n🌿 Huile de ricin : croissance\\\\n\\\\nAppliquez sur cheveux humides pour sceller l'hydratation !";
    }

    if (lowerMessage.includes("croissance") || lowerMessage.includes("pousser")) {
      return "Pour favoriser la croissance :\\\\n\\\\n🌱 Massez votre cuir chevelu régulièrement\\\\n🌱 Maintenez une bonne hydratation\\\\n🌱 Protégez vos pointes (coiffures protectrices)\\\\n🌱 Utilisez de l'huile de ricin\\\\n🌱 Adoptez une alimentation équilibrée\\\\n🌱 Évitez la chaleur excessive";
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

    setMessages(\\\[...messages, userMessage]);
    setInputValue("");

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: getBotResponse(inputValue),
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => \\\[...prev, botResponse]);
    }, 500);
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/\\\* Header \\\*/}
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

      {/\\\* Messages \\\*/}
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
                className={`flex-1 max-w-\\\[75%] ${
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

      {/\\\* Quick questions \\\*/}
      {messages.length <= 2 \\\&\\\& (
        <div className="px-4 pb-2 max-w-lg mx-auto w-full">
          <p className="text-xs text-gray-500 mb-2">Questions rapides :</p>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {QUICK\\\_QUESTIONS.map((question, idx) => (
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

      {/\\\* Input \\\*/}
      <div className="border-t border-gray-200 bg-white p-4 pb-20">
        <div className="max-w-lg mx-auto flex gap-2">
          <Input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" \\\&\\\& sendMessage()}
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
```

\---

### 📄 `src/app/pages/Home.tsx`

```typescript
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
  const userName = localStorage.getItem("userName")?.split(" ")\\\[0] || "Belle";
  const quizCompleted = localStorage.getItem("quizCompleted") === "true";

  useEffect(() => {
    if (!quizCompleted) {
      navigate("/quiz");
    }
  }, \\\[quizCompleted, navigate]);

  if (!quizCompleted) return null;

  const todayRoutine = {
    type: "Hydratation",
    description: "Vos cheveux ont soif ! Appliquez un leave-in léger aujourd'hui.",
    icon: <Droplets className="w-6 h-6 text-blue-500" />,
    color: "bg-blue-50 text-blue-700 border-blue-100"
  };

  return (
    <div className="min-h-screen bg-\\\[#FDFBF7] pb-24">
      {/\\\* Header \\\*/}
      <header className="px-6 pt-12 pb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-serif text-stone-800">Bonjour, {userName} !</h1>
          <p className="text-stone-500 text-sm mt-1">Prête pour votre routine ?</p>
        </div>
        <Link to="/profile">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format\\\&fit=crop\\\&q=80\\\&w=200\\\&h=200" 
              alt="Profile" 
              className="w-full h-full object-cover"
              fallback="user"
            />
          </div>
        </Link>
      </header>

      <div className="px-6 space-y-6">
        {/\\\* Daily Routine Widget \\\*/}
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

        {/\\\* Quick Actions Grid \\\*/}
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

        {/\\\* Video Feed Teaser \\\*/}
        <Link to="/videos">
          <motion.div 
            whileTap={{ scale: 0.98 }}
            className="relative h-40 rounded-2xl overflow-hidden group"
          >
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1594950346062-1786196f30a9?q=80\\\&w=1080\\\&auto=format\\\&fit=crop" 
              alt="Videos" 
              className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105"
              fallback="user"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-5">
              <div className="flex items-center justify-between text-white">
                <div>
                  <h3 className="font-semibold text-lg">Inspiration Vidéo</h3>
                  <p className="text-sm text-white/80">Tutos \\\& Astuces pour vous</p>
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
```

\---

### 📄 `src/app/pages/Login.tsx`

```typescript
import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { motion } from "motion/react";
import { Mail, Lock, Sparkles } from "lucide-react";
import { toast } from "sonner";

export function Login() {
  const navigate = useNavigate();
  const \\\[isSignUp, setIsSignUp] = useState(false);
  const \\\[email, setEmail] = useState("");
  const \\\[password, setPassword] = useState("");
  const \\\[name, setName] = useState("");

  const handleSocialLogin = (provider: string) => {
    // Simulate social login
    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("authProvider", provider);
    localStorage.setItem("userName", `Utilisateur ${provider}`);
    toast.success(`Connexion réussie avec ${provider} !`);
    
    // Check if quiz is completed
    const quizCompleted = localStorage.getItem("quizCompleted") === "true";
    if (quizCompleted) {
      navigate("/");
    } else {
      navigate("/quiz");
    }
  };

  const handleEmailAuth = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password || (isSignUp \\\&\\\& !name)) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }

    // Simulate email authentication
    localStorage.setItem("isAuthenticated", "true");
    localStorage.setItem("authProvider", "email");
    localStorage.setItem("userName", isSignUp ? name : email.split("@")\\\[0]);
    toast.success(isSignUp ? "Compte créé avec succès !" : "Connexion réussie !");
    
    // Check if quiz is completed
    const quizCompleted = localStorage.getItem("quizCompleted") === "true";
    if (quizCompleted) {
      navigate("/");
    } else {
      navigate("/quiz");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-amber-500 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/\\\* Logo/Brand \\\*/}
        <div className="text-center mb-8">
          <motion.div
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center justify-center p-4 bg-white/10 backdrop-blur-sm rounded-full mb-4"
          >
            <Sparkles className="w-12 h-12 text-white" />
          </motion.div>
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-4xl font-bold text-white mb-2"
          >
            CurlyTex
          </motion.h1>
          <motion.p
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white/80"
          >
            Votre guide pour cheveux texturés
          </motion.p>
        </div>

        {/\\\* Login Card \\\*/}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-2xl p-8"
        >
          <h2 className="text-2xl font-bold text-center mb-6">
            {isSignUp ? "Créer un compte" : "Bienvenue"}
          </h2>

          {/\\\* Social Login Buttons \\\*/}
          <div className="space-y-3 mb-6">
            <Button
              onClick={() => handleSocialLogin("Google")}
              variant="outline"
              className="w-full h-12 text-base border-2 hover:border-gray-400"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continuer avec Google
            </Button>

            <Button
              onClick={() => handleSocialLogin("Apple")}
              variant="outline"
              className="w-full h-12 text-base border-2 hover:border-gray-400"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              Continuer avec Apple
            </Button>
          </div>

          <div className="relative mb-6">
            <Separator />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-sm text-gray-500">
              ou
            </span>
          </div>

          {/\\\* Email/Password Form \\\*/}
          <form onSubmit={handleEmailAuth} className="space-y-4">
            {isSignUp \\\&\\\& (
              <div>
                <Label htmlFor="name">Nom complet</Label>
                <div className="relative mt-2">
                  <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom"
                    className="h-12 pl-4"
                  />
                </div>
              </div>
            )}

            <div>
              <Label htmlFor="email">Email</Label>
              <div className="relative mt-2">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  className="h-12 pl-10"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-12 pl-10"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-base bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              {isSignUp ? "Créer mon compte" : "Se connecter"}
            </Button>
          </form>

          {/\\\* Toggle Sign Up/Sign In \\\*/}
          <div className="text-center mt-6">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              {isSignUp ? (
                <>
                  Déjà un compte ?{" "}
                  <span className="font-semibold text-purple-600">Se connecter</span>
                </>
              ) : (
                <>
                  Pas encore de compte ?{" "}
                  <span className="font-semibold text-purple-600">S'inscrire</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/\\\* Privacy Notice \\\*/}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center text-white/70 text-xs mt-6 px-4"
        >
          En continuant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité
        </motion.p>
      </motion.div>
    </div>
  );
}
```

\---

### 📄 `src/app/pages/Products.tsx`

```typescript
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
  const \\\[products, setProducts] = useState<any\\\[]>(\\\[]);
  const \\\[searchQuery, setSearchQuery] = useState("");
  const \\\[priceRange, setPriceRange] = useState(\\\[0, 50]);
  const \\\[maxDistance, setMaxDistance] = useState(5);
  const \\\[showEcoOnly, setShowEcoOnly] = useState(false);
  const \\\[showBioOnly, setShowBioOnly] = useState(false);
  const \\\[hairTypeFilter, setHairTypeFilter] = useState("all");
  const \\\[favorites, setFavorites] = useState<Set<number>>(new Set());

  useEffect(() => {
    const saved = localStorage.getItem("curlytex\\\_products");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length < 10) {
        setProducts(defaultProducts);
        localStorage.setItem("curlytex\\\_products", JSON.stringify(defaultProducts));
      } else {
        setProducts(parsed);
      }
    } else {
      setProducts(defaultProducts);
      localStorage.setItem("curlytex\\\_products", JSON.stringify(defaultProducts));
    }
  }, \\\[]);

  const userHairType = localStorage.getItem("hairType") || "";

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = product.price >= priceRange\\\[0] \\\&\\\& product.price <= priceRange\\\[1];
    const matchesDistance = product.distance <= maxDistance;
    const matchesEco = !showEcoOnly || product.eco;
    const matchesBio = !showBioOnly || product.bio;
    const matchesHairType = hairTypeFilter === "all" || product.hairTypes.includes(hairTypeFilter);

    return matchesSearch \\\&\\\& matchesPrice \\\&\\\& matchesDistance \\\&\\\& matchesEco \\\&\\\& matchesBio \\\&\\\& matchesHairType;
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
      {/\\\* Header \\\*/}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-lg mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">Produits Recommandés</h1>
          
          {/\\\* Search bar \\\*/}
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
                  {/\\\* Price range \\\*/}
                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Budget: {priceRange\\\[0]}$ - {priceRange\\\[1]}$
                    </label>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={50}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  {/\\\* Distance \\\*/}
                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Distance max: {maxDistance} km
                    </label>
                    <Slider
                      value={\\\[maxDistance]}
                      onValueChange={(v) => setMaxDistance(v\\\[0])}
                      max={10}
                      step={0.5}
                      className="w-full"
                    />
                  </div>

                  {/\\\* Hair Type \\\*/}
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

                  {/\\\* Eco/Bio filters \\\*/}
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

          {userHairType \\\&\\\& (
            <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
              <span>Adapté pour cheveux type</span>
              <Badge variant="secondary">{userHairType}</Badge>
            </div>
          )}
        </div>
      </div>

      {/\\\* Products grid \\\*/}
      <div className="max-w-lg mx-auto p-4">
        <div className="grid grid-cols-1 gap-4">
          {filteredProducts.map((product) => {
            const isCompatible = userHairType \\\&\\\& product.hairTypes.includes(userHairType);
            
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
                      {product.eco \\\&\\\& (
                        <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                          Éco
                        </Badge>
                      )}
                      {product.bio \\\&\\\& (
                        <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 text-xs">
                          Bio
                        </Badge>
                      )}
                      {isCompatible \\\&\\\& (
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

        {filteredProducts.length === 0 \\\&\\\& (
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
```

\---

### 📄 `src/app/pages/Profile.tsx`

```typescript
import { BottomNav } from "../components/BottomNav";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Settings, Sparkles, CheckCircle2, Award, Camera, Heart, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { motion } from "motion/react";
import { toast } from "sonner";

const HAIR\\\_TYPE\\\_INFO: Record<string, { name: string; description: string; tips: string\\\[] }> = {
  "2A": {
    name: "Ondulé Fin",
    description: "Cheveux avec de légères vagues en forme de S, texture fine et lisse.",
    tips: \\\[
      "Utilisez des produits légers pour ne pas alourdir",
      "Séchez à l'air libre ou avec un diffuseur",
      "Évitez les huiles trop lourdes",
    ],
  },
  "2B": {
    name: "Ondulé Moyen",
    description: "Vagues en S plus définies, texture moyenne avec un peu de volume.",
    tips: \\\[
      "Moussez pour définir les vagues",
      "Utilisez un gel léger",
      "Séchage tête en bas pour le volume",
    ],
  },
  "2C": {
    name: "Ondulé Épais",
    description: "Vagues en S prononcées avec tendance au frisottis.",
    tips: \\\[
      "Hydratez régulièrement",
      "Utilisez un gel ou une crème coiffante",
      "Technique du plopping recommandée",
    ],
  },
  "3A": {
    name: "Bouclé Large",
    description: "Boucles larges et souples en forme de spirale.",
    tips: \\\[
      "Définissez avec un curl cream",
      "Scrunchez pour activer les boucles",
      "Hydratation moyenne nécessaire",
    ],
  },
  "3B": {
    name: "Bouclé Moyen",
    description: "Boucles bien définies en spirales, texture élastique.",
    tips: \\\[
      "Hydratation intensive",
      "Méthode LOC (Liquid-Oil-Cream)",
      "Protégez la nuit avec bonnet satin",
    ],
  },
  "3C": {
    name: "Bouclé Serré",
    description: "Boucles serrées en tire-bouchon, texture dense.",
    tips: \\\[
      "Hydratation quotidienne essentielle",
      "Démêlez uniquement sur cheveux mouillés",
      "Utilisez des produits riches",
    ],
  },
  "4A": {
    name: "Crépu Souple",
    description: "Petites boucles en spirale très serrées, pattern en S.",
    tips: \\\[
      "Hydratation maximale nécessaire",
      "Méthode LOC ou LCO",
      "Coiffures protectrices recommandées",
    ],
  },
  "4B": {
    name: "Crépu Zigzag",
    description: "Texture en zigzag, peu de pattern défini.",
    tips: \\\[
      "Scellez l'hydratation avec une huile/beurre",
      "Manipulez délicatement",
      "Coiffures protectrices essentielles",
    ],
  },
  "4C": {
    name: "Crépu Dense",
    description: "Cheveux très serrés sans motif de boucle visible, très fragiles.",
    tips: \\\[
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

  const hairInfo = hairType ? HAIR\\\_TYPE\\\_INFO\\\[hairType] : null;

  // Calculate profile completion
  const completionItems = \\\[
    { completed: !!hairType, label: "Type de cheveux défini" },
    { completed: quizCompleted || scanCompleted, label: "Diagnostic effectué" },
  ];
  const completionPercentage = (completionItems.filter((i) => i.completed).length / completionItems.length) \\\* 100;

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("authProvider");
    localStorage.removeItem("userName");
    toast.success("Déconnexion réussie");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50 pb-20">
      {/\\\* Header \\\*/}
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
                src="https://images.unsplash.com/photo-1508204152195-1ce799200f89?w=100\\\&h=100\\\&fit=crop"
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
        {/\\\* Completion card \\\*/}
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

        {/\\\* Hair type result \\\*/}
        {hairType \\\&\\\& hairInfo ? (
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

        {/\\\* Quick actions \\\*/}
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

        {/\\\* Stats \\\*/}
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
}```

---

### 📄 `src/app/pages/Quiz.tsx`

```typescript
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, Sparkles, Wand2, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { toast } from "sonner";

// Simple, illustrated questions for all ages
const questions = \\\[
  {
    id: 1,
    question: "Lorsque vos cheveux sèchent naturellement, quelle est leur forme ?",
    image: "https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?w=800\\\&auto=format\\\&fit=crop\\\&q=60",
    options: \\\[
      { 
        value: "Raides", 
        label: "Ils restent droits, sans mouvement particulier", 
        image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=200\\\&h=200\\\&fit=crop",
        points: { "1A": 5, "1B": 4, "2A": 1 } 
      },
      { 
        value: "Ondulés", 
        label: "Ils forment de légères vagues", 
        image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=200\\\&h=200\\\&fit=crop",
        points: { "2A": 4, "2B": 4, "2C": 4 } 
      },
      { 
        value: "Bouclés", 
        label: "Ils forment des boucles ou des ressorts définis", 
        image: "https://images.unsplash.com/photo-1582095133179-bfd08d2c943e?w=200\\\&h=200\\\&fit=crop",
        points: { "3A": 4, "3B": 4, "3C": 4 } 
      },
      { 
        value: "Crépus", 
        label: "Ils sont très serrés, en forme de Z ou compacts", 
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200\\\&h=200\\\&fit=crop",
        points: { "4A": 4, "4B": 4, "4C": 4 } 
      },
    ],
  },
  {
    id: 2,
    question: "Au toucher, comment décririez-vous la texture de vos cheveux ?",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800\\\&auto=format\\\&fit=crop\\\&q=60",
    options: \\\[
      { 
        value: "Doux \\\& Fin", 
        label: "Comme de la soie, texture légère", 
        points: { "1A": 2, "2A": 2, "3A": 1 } 
      },
      { 
        value: "Cotonneux", 
        label: "Moelleux comme du coton", 
        points: { "3B": 2, "3C": 2, "4A": 2 } 
      },
      { 
        value: "Sec \\\& Épais", 
        label: "Texture plus rêche ou épaisse", 
        points: { "4B": 2, "4C": 2 } 
      },
    ],
  },
  {
    id: 3,
    question: "Lorsque vous étirez doucement une mèche, comment réagit-elle ?",
    image: "https://images.unsplash.com/photo-1492106087820-71f1717878e2?w=800\\\&auto=format\\\&fit=crop\\\&q=60",
    options: \\\[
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
  const \\\[currentQuestion, setCurrentQuestion] = useState(0);
  const \\\[scores, setScores] = useState<Record<string, number>>({});
  const \\\[showResult, setShowResult] = useState(false);
  const \\\[calculatedType, setCalculatedType] = useState("3B");

  const handleOptionClick = (points: Record<string, number>) => {
    // Add points
    const newScores = { ...scores };
    Object.entries(points).forEach((\\\[key, val]) => {
      newScores\\\[key] = (newScores\\\[key] || 0) + val;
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
    
    Object.entries(finalScores).forEach((\\\[type, score]) => {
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
        title: "Ondulés \\\& Souples",
        desc: "Vos cheveux présentent de belles ondulations naturelles. Ils apprécient les textures légères.",
        routine: "Shampoing doux + Après-shampoing léger + Spray texturisant",
        image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600\\\&auto=format\\\&fit=crop"
      };
    } else if (type.startsWith("3")) {
      return {
        title: "Bouclés \\\& Définis",
        desc: "De magnifiques boucles rebondies ! Elles demandent de l'hydratation pour révéler leur brillance.",
        routine: "Crème hydratante + Gelée définition + Plopping",
        image: "https://images.unsplash.com/photo-1582095133179-bfd08d2c943e?w=600\\\&auto=format\\\&fit=crop"
      };
    } else {
      return {
        title: "Crépus \\\& Versatiles",
        desc: "Une texture riche et magnifique ! Vos cheveux nécessitent une hydratation profonde et protectrice.",
        routine: "Bain d'huile + Masque profond + Beurre scellant",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600\\\&auto=format\\\&fit=crop"
      };
    }
  };

  if (showResult) {
    const result = getResultContent(calculatedType);
    return (
      <div className="min-h-screen bg-\\\[#FDFBF7] flex flex-col items-center justify-center p-6 text-center">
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

  const currentQ = questions\\\[currentQuestion];

  return (
    <div className="min-h-screen bg-\\\[#FDFBF7] flex flex-col">
      {/\\\* Header \\\*/}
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
            {questions.map((\\\_, idx) => (
              <div 
                key={idx} 
                className={`w-2 h-2 rounded-full transition-colors ${idx === currentQuestion ? "bg-purple-600" : "bg-gray-200"}`}
              />
            ))}
          </div>
        </div>
        <div className="w-10" />
      </div>

      {/\\\* Content \\\*/}
      <div className="flex-1 max-w-md mx-auto w-full p-6 flex flex-col items-center">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="w-full"
        >
          {/\\\* Illustration Area \\\*/}
          <div className="aspect-\\\[4/3] rounded-3xl overflow-hidden mb-8 shadow-sm border border-stone-100 relative group">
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

          {/\\\* Options \\\*/}
          <div className="grid gap-4">
            {currentQ.options.map((option, idx) => (
              <motion.button
                key={idx}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleOptionClick(option.points)}
                className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:border-purple-300 transition-colors text-left group"
              >
                {option.image \\\&\\\& (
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
```

\---

### 📄 `src/app/pages/Reviews.tsx`

```typescript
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

const INITIAL\\\_REVIEWS: Review\\\[] = \\\[
  {
    id: 1,
    username: "Sophie M.",
    avatar: "https://images.unsplash.com/photo-1508204152195-1ce799200f89?w=100\\\&h=100\\\&fit=crop",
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
    avatar: "https://images.unsplash.com/photo-1710089257626-9688aa5eca85?w=100\\\&h=100\\\&fit=crop",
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
    avatar: "https://images.unsplash.com/photo-1612690207805-a3c172ea6e8c?w=100\\\&h=100\\\&fit=crop",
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
    avatar: "https://images.unsplash.com/photo-1508204152195-1ce799200f89?w=100\\\&h=100\\\&fit=crop",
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
  const \\\[reviews, setReviews] = useState<Review\\\[]>(() => {
    const saved = localStorage.getItem("productReviews");
    return saved ? JSON.parse(saved) : INITIAL\\\_REVIEWS;
  });
  const \\\[likedReviews, setLikedReviews] = useState<Set<number>>(new Set());
  const \\\[isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Form state
  const \\\[newReviewProduct, setNewReviewProduct] = useState("");
  const \\\[newReviewRating, setNewReviewRating] = useState(5);
  const \\\[newReviewTitle, setNewReviewTitle] = useState("");
  const \\\[newReviewContent, setNewReviewContent] = useState("");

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
      avatar: "https://images.unsplash.com/photo-1508204152195-1ce799200f89?w=100\\\&h=100\\\&fit=crop",
      hairType,
      productName: newReviewProduct,
      rating: newReviewRating,
      title: newReviewTitle,
      content: newReviewContent,
      likes: 0,
      comments: 0,
      date: new Date().toISOString().split("T")\\\[0],
      helpful: false,
    };

    const updatedReviews = \\\[newReview, ...reviews];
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
      {/\\\* Header \\\*/}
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
                      {\\\[1, 2, 3, 4, 5].map((star) => (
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

      {/\\\* Reviews list \\\*/}
      <div className="max-w-lg mx-auto p-4 space-y-4 pb-24">
        {reviews.map((review) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-200"
          >
            {/\\\* User info \\\*/}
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

            {/\\\* Product and rating \\\*/}
            <div className="mb-3">
              <p className="font-medium text-sm text-gray-700 mb-1">
                {review.productName}
              </p>
              <div className="flex items-center gap-1">
                {\\\[1, 2, 3, 4, 5].map((star) => (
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

            {/\\\* Review content \\\*/}
            <div className="mb-3">
              <h4 className="font-semibold mb-1">{review.title}</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                {review.content}
              </p>
            </div>

            {/\\\* Actions \\\*/}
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

              {review.helpful \\\&\\\& (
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
```

\---

### 📄 `src/app/pages/Scanner.tsx`

```typescript
import { useState, useRef } from "react";
import { motion } from "motion/react";
import { ChevronLeft, Camera, Upload, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { toast } from "sonner";

export function Scanner() {
  const navigate = useNavigate();
  const \\\[isScanning, setIsScanning] = useState(false);
  const \\\[scannedImage, setScannedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleScan = () => {
    setIsScanning(true);
    
    // Simulate scanning process
    setTimeout(() => {
      const hairTypes = \\\["2A", "2B", "2C", "3A", "3B", "3C", "4A", "4B", "4C"];
      const randomType = hairTypes\\\[Math.floor(Math.random() \\\* hairTypes.length)];
      
      localStorage.setItem("hairType", randomType);
      localStorage.setItem("scanCompleted", "true");
      
      setIsScanning(false);
      toast.success("Analyse terminée !");
      
      setTimeout(() => {
        navigate("/profile");
      }, 1000);
    }, 3000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.\\\[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setScannedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/\\\* Header \\\*/}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-lg mx-auto p-4">
          <div className="flex items-center justify-between">
            <Link to="/">
              <Button variant="ghost" size="icon">
                <ChevronLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-amber-600" />
              <h1 className="font-bold">Scanner Cheveux</h1>
            </div>
            <div className="w-10" />
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto p-6 pb-24">
        {/\\\* Info card \\\*/}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-amber-100">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-amber-100 rounded-full">
              <Sparkles className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-semibold mb-2">Comment ça marche ?</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Notre IA analyse la texture, la densité et la forme de vos boucles
                pour déterminer votre type de cheveux avec précision.
              </p>
            </div>
          </div>
        </div>

        {/\\\* Scanner area \\\*/}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 mb-6">
          {scannedImage ? (
            <div className="relative">
              <img
                src={scannedImage}
                alt="Photo de vos cheveux"
                className="w-full h-64 object-cover rounded-xl"
              />
              {isScanning \\\&\\\& (
                <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
                  <motion.div
                    className="w-full h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 3, ease: "linear" }}
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-gray-300 rounded-xl">
              <Camera className="w-16 h-16 text-gray-400 mb-4" />
              <p className="text-gray-500 text-center">
                Prenez une photo claire de vos cheveux
              </p>
            </div>
          )}
        </div>

        {/\\\* Action buttons \\\*/}
        <div className="space-y-3">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/\\\*"
            capture="environment"
            className="hidden"
          />
          
          {!scannedImage ? (
            <Button
              onClick={() => fileInputRef.current?.click()}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white h-14 text-lg"
            >
              <Camera className="w-5 h-5 mr-2" />
              Prendre une photo
            </Button>
          ) : (
            <>
              <Button
                onClick={handleScan}
                disabled={isScanning}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white h-14 text-lg"
              >
                {isScanning ? (
                  <>
                    <motion.div
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    Analyse en cours...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Analyser mes cheveux
                  </>
                )}
              </Button>
              
              <Button
                onClick={() => {
                  setScannedImage(null);
                  setIsScanning(false);
                }}
                variant="outline"
                className="w-full h-14"
                disabled={isScanning}
              >
                <Upload className="w-5 h-5 mr-2" />
                Choisir une autre photo
              </Button>
            </>
          )}
        </div>

        {/\\\* Tips \\\*/}
        <div className="mt-8 bg-amber-50 rounded-xl p-4 border border-amber-200">
          <h4 className="font-semibold text-amber-900 mb-3">Conseils pour une meilleure analyse :</h4>
          <ul className="space-y-2 text-sm text-amber-800">
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-0.5">•</span>
              <span>Prenez la photo en lumière naturelle</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-0.5">•</span>
              <span>Assurez-vous que vos cheveux sont propres et secs</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-600 mt-0.5">•</span>
              <span>Capturez une section claire de vos boucles</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
```

\---

### 📄 `src/app/pages/VideoFeed.tsx`

```typescript
import { useState, useEffect } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { BottomNav } from "../components/BottomNav";
import { Heart, MessageCircle, Share2, ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { defaultVideos } from "../lib/defaultData";

export function VideoFeed() {
  const \\\[videos, setVideos] = useState<any\\\[]>(\\\[]);
  const \\\[currentVideo, setCurrentVideo] = useState(0);
  const \\\[likedVideos, setLikedVideos] = useState<Set<number>>(new Set());

  useEffect(() => {
    const saved = localStorage.getItem("curlytex\\\_videos");
    if (saved) {
      setVideos(JSON.parse(saved));
    } else {
      setVideos(defaultVideos);
      localStorage.setItem("curlytex\\\_videos", JSON.stringify(defaultVideos));
    }
  }, \\\[]);

  const handleLike = (videoId: number) => {
    setLikedVideos((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(videoId)) {
        newSet.delete(videoId);
      } else {
        newSet.add(videoId);
      }
      return newSet;
    });
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    const videoHeight = window.innerHeight;
    const newIndex = Math.round(scrollTop / videoHeight);
    if (newIndex !== currentVideo \\\&\\\& newIndex >= 0 \\\&\\\& newIndex < videos.length) {
      setCurrentVideo(newIndex);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-black">
      {/\\\* Header \\\*/}
      <div className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/50 to-transparent p-4">
        <div className="flex justify-between items-center max-w-lg mx-auto">
          <Link to="/" className="text-white hover:text-amber-400 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-xl font-bold text-white">Vidéos pour vous</h1>
          <div className="w-6" /> {/\\\* Spacer for centering \\\*/}
        </div>
      </div>

      {/\\\* Video Feed \\\*/}
      <div
        className="h-screen overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
        onScroll={handleScroll}
      >
        {videos.map((video, index) => (
          <div
            key={video.id}
            className="h-screen w-full snap-start relative flex items-center justify-center"
          >
            <ImageWithFallback
              src={video.image}
              alt={video.description}
              className="w-full h-full object-cover"
              fallback="user"
            />

            {/\\\* Gradient overlay \\\*/}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />

            {/\\\* Content overlay \\\*/}
            <div className="absolute bottom-20 left-0 right-0 p-6 max-w-lg mx-auto">
              <div className="flex gap-4">
                <div className="flex-1">
                  <p className="text-white font-semibold mb-2">{video.username}</p>
                  <p className="text-white text-sm mb-3">{video.description}</p>
                  <div className="inline-block px-3 py-1 bg-amber-500/90 rounded-full">
                    <span className="text-white text-xs font-medium">
                      Type {video.hairType}
                    </span>
                  </div>
                </div>

                {/\\\* Action buttons \\\*/}
                <div className="flex flex-col gap-5 items-center">
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => handleLike(video.id)}
                    className="flex flex-col items-center"
                  >
                    <Heart
                      className={`w-7 h-7 ${
                        likedVideos.has(video.id)
                          ? "fill-red-500 text-red-500"
                          : "text-white"
                      }`}
                    />
                    <span className="text-white text-xs mt-1">
                      {likedVideos.has(video.id)
                        ? video.likes + 1
                        : video.likes}
                    </span>
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    className="flex flex-col items-center"
                  >
                    <MessageCircle className="w-7 h-7 text-white" />
                    <span className="text-white text-xs mt-1">
                      {video.comments}
                    </span>
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    className="flex flex-col items-center"
                  >
                    <Share2 className="w-7 h-7 text-white" />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
```

\---

### 📄 `src/app/components/BottomNav.tsx`

```typescript
import { Home, Search, Calendar, MessageCircle, User } from "lucide-react";
import { Link, useLocation } from "react-router";

export function BottomNav() {
  const location = useLocation();
  
  const navItems = \\\[
    { path: "/", icon: Home, label: "Accueil" },
    { path: "/products", icon: Search, label: "Produits" },
    { path: "/calendar", icon: Calendar, label: "Calendrier" },
    { path: "/chatbot", icon: MessageCircle, label: "Chat" },
    { path: "/profile", icon: User, label: "Profil" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                isActive ? "text-amber-600" : "text-gray-500"
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs mt-1">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
```

\---

### 📄 `src/app/components/ProtectedRoute.tsx`

```typescript
import { Navigate } from "react-router";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
```

\---

### 📄 `package.json`

```typescript
{
  "name": "@figma/my-make-file",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "build": "vite build"
  },
  "dependencies": {
    "@emotion/react": "11.14.0",
    "@emotion/styled": "11.14.1",
    "@mui/icons-material": "7.3.5",
    "@mui/material": "7.3.5",
    "@popperjs/core": "2.11.8",
    "@radix-ui/react-accordion": "1.2.3",
    "@radix-ui/react-alert-dialog": "1.1.6",
    "@radix-ui/react-aspect-ratio": "1.1.2",
    "@radix-ui/react-avatar": "1.1.3",
    "@radix-ui/react-checkbox": "1.1.4",
    "@radix-ui/react-collapsible": "1.1.3",
    "@radix-ui/react-context-menu": "2.2.6",
    "@radix-ui/react-dialog": "1.1.6",
    "@radix-ui/react-dropdown-menu": "2.1.6",
    "@radix-ui/react-hover-card": "1.1.6",
    "@radix-ui/react-label": "2.1.2",
    "@radix-ui/react-menubar": "1.1.6",
    "@radix-ui/react-navigation-menu": "1.2.5",
    "@radix-ui/react-popover": "1.1.6",
    "@radix-ui/react-progress": "1.1.2",
    "@radix-ui/react-radio-group": "1.2.3",
    "@radix-ui/react-scroll-area": "1.2.3",
    "@radix-ui/react-select": "2.1.6",
    "@radix-ui/react-separator": "1.1.2",
    "@radix-ui/react-slider": "1.2.3",
    "@radix-ui/react-slot": "1.1.2",
    "@radix-ui/react-switch": "1.1.3",
    "@radix-ui/react-tabs": "1.1.3",
    "@radix-ui/react-toggle-group": "1.1.2",
    "@radix-ui/react-toggle": "1.1.2",
    "@radix-ui/react-tooltip": "1.1.8",
    "class-variance-authority": "0.7.1",
    "clsx": "2.1.1",
    "cmdk": "1.1.1",
    "date-fns": "3.6.0",
    "embla-carousel-react": "8.6.0",
    "input-otp": "1.4.2",
    "lucide-react": "0.487.0",
    "motion": "12.23.24",
    "next-themes": "0.4.6",
    "react-day-picker": "8.10.1",
    "react-dnd": "16.0.1",
    "react-dnd-html5-backend": "16.0.1",
    "react-hook-form": "7.55.0",
    "react-popper": "2.3.0",
    "react-resizable-panels": "2.1.7",
    "react-responsive-masonry": "2.7.1",
    "react-router": "7.13.0",
    "react-slick": "0.31.0",
    "recharts": "2.15.2",
    "sonner": "2.0.3",
    "tailwind-merge": "3.2.0",
    "tw-animate-css": "1.3.8",
    "vaul": "1.1.2"
  },
  "devDependencies": {
    "@tailwindcss/vite": "4.1.12",
    "@vitejs/plugin-react": "4.7.0",
    "tailwindcss": "4.1.12",
    "vite": "6.3.5"
  },
  "peerDependencies": {
    "react": "18.3.1",
    "react-dom": "18.3.1"
  },
  "peerDependenciesMeta": {
    "react": {
      "optional": true
    },
    "react-dom": {
      "optional": true
    }
  },
  "pnpm": {
    "overrides": {
      "vite": "6.3.5"
    }
  }
}
```

\---

