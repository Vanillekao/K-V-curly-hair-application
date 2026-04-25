import { useState, useRef } from "react";
import { motion } from "motion/react";
import { ChevronLeft, Camera, Upload, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { toast } from "sonner";

export function Scanner() {
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = useState(false);
  const [scannedImage, setScannedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleScan = () => {
    setIsScanning(true);
    
    // Simulate scanning process
    setTimeout(() => {
      const hairTypes = ["2A", "2B", "2C", "3A", "3B", "3C", "4A", "4B", "4C"];
      const randomType = hairTypes[Math.floor(Math.random() * hairTypes.length)];
      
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
    const file = e.target.files?.[0];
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
      {/* Header */}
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
        {/* Info card */}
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

        {/* Scanner area */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 mb-6">
          {scannedImage ? (
            <div className="relative">
              <img
                src={scannedImage}
                alt="Photo de vos cheveux"
                className="w-full h-64 object-cover rounded-xl"
              />
              {isScanning && (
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

        {/* Action buttons */}
        <div className="space-y-3">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/*"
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

        {/* Tips */}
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
