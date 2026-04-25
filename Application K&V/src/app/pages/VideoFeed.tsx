import { useState, useEffect } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { BottomNav } from "../components/BottomNav";
import { Heart, MessageCircle, Share2, ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { defaultVideos } from "../lib/defaultData";

export function VideoFeed() {
  const [videos, setVideos] = useState<any[]>([]);
  const [currentVideo, setCurrentVideo] = useState(0);
  const [likedVideos, setLikedVideos] = useState<Set<number>>(new Set());

  useEffect(() => {
    const saved = localStorage.getItem("curlytex_videos");
    if (saved) {
      setVideos(JSON.parse(saved));
    } else {
      setVideos(defaultVideos);
      localStorage.setItem("curlytex_videos", JSON.stringify(defaultVideos));
    }
  }, []);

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
    if (newIndex !== currentVideo && newIndex >= 0 && newIndex < videos.length) {
      setCurrentVideo(newIndex);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-black">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/50 to-transparent p-4">
        <div className="flex justify-between items-center max-w-lg mx-auto">
          <Link to="/" className="text-white hover:text-amber-400 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-xl font-bold text-white">Vidéos pour vous</h1>
          <div className="w-6" /> {/* Spacer for centering */}
        </div>
      </div>

      {/* Video Feed */}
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

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />

            {/* Content overlay */}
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

                {/* Action buttons */}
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
