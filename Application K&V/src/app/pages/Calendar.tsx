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

const MONTHS = [
  "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
  "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
];

const EVENT_TYPES = [
  { value: "wash", label: "Wash Day", icon: Droplet, color: "bg-blue-500" },
  { value: "treatment", label: "Soin Profond", icon: Sparkles, color: "bg-purple-500" },
  { value: "style", label: "Coiffure", icon: Sparkles, color: "bg-pink-500" },
  { value: "frizz", label: "Frisottis", icon: Wind, color: "bg-orange-500" },
  { value: "good", label: "Good Hair Day", icon: Sparkles, color: "bg-green-500" },
];

export function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<HairEvent[]>(() => {
    const saved = localStorage.getItem("hairEvents");
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [newEventType, setNewEventType] = useState<string>("wash");
  const [newEventNotes, setNewEventNotes] = useState("");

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

    const updatedEvents = [...events, newEvent];
    setEvents(updatedEvents);
    localStorage.setItem("hairEvents", JSON.stringify(updatedEvents));

    setNewEventNotes("");
    setSelectedDate(null);
    toast.success("Événement ajouté !");
  };

  const days = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(<div key={`empty-${i}`} className="aspect-square" />);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dayEvents = getEventsForDate(day);
    const isToday =
      day === new Date().getDate() &&
      month === new Date().getMonth() &&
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
        {dayEvents.length > 0 && (
          <div className="flex gap-0.5 mt-1">
            {dayEvents.slice(0, 3).map((event, idx) => {
              const eventType = EVENT_TYPES.find((t) => t.value === event.type);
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
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-lg mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">Calendrier Capillaire</h1>
          
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="icon" onClick={goToPreviousMonth}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <h2 className="text-xl font-semibold">
              {MONTHS[month]} {year}
            </h2>
            <Button variant="ghost" size="icon" onClick={goToNextMonth}>
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto p-4">
        {/* Legend */}
        <div className="bg-white rounded-xl p-4 mb-4 shadow-sm">
          <h3 className="font-semibold mb-3 text-sm">Légende :</h3>
          <div className="flex flex-wrap gap-2">
            {EVENT_TYPES.map((type) => (
              <div key={type.value} className="flex items-center gap-1.5">
                <div className={`w-3 h-3 rounded-full ${type.color}`} />
                <span className="text-xs text-gray-600">{type.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar grid */}
        <div className="bg-white rounded-xl p-4 shadow-sm mb-4">
          <div className="grid grid-cols-7 gap-2 mb-2">
            {["D", "L", "M", "M", "J", "V", "S"].map((day, i) => (
              <div key={i} className="text-center text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">{days}</div>
        </div>

        {/* Add event dialog */}
        <Dialog open={selectedDate !== null} onOpenChange={(open) => !open && setSelectedDate(null)}>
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
                  {EVENT_TYPES.map((type) => {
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

        {/* Recent events */}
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
                  const eventType = EVENT_TYPES.find((t) => t.value === event.type);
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
                        {event.notes && (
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
