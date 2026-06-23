/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Camera, Trash2, ZoomIn, X, Edit2, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PolaroidPhoto } from "../types";

const DIRECT_DEFAULT_PHOTOS: PolaroidPhoto[] = [
  {
    id: "photo_3",
    url: "/photos/photo-3.png",
    caption: "Double buns and sweet little smiles since childhood 👑",
    date: "The cutest throwback",
  },
  {
    id: "photo_1",
    url: "/photos/photo-1.png",
    caption: "The most beautiful smile in the world 💜",
    date: "A gorgeous day",
  },
  {
    id: "photo_2",
    url: "/photos/photo-2.png",
    caption: "My favourite notification and absolute love of my life ✨",
    date: "Every single day",
  },
];

export function PolaroidGallery() {
  const [photos, setPhotos] = useState<PolaroidPhoto[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<PolaroidPhoto | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCaption, setEditCaption] = useState("");

  // Load from LocalStorage or seed defaults
  useEffect(() => {
    const saved = localStorage.getItem("birthday_surprises_photos");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as PolaroidPhoto[];
        // If the saved photos are tracking old presets, migrate/update them in-place!
        const migrated = parsed.map((item) => {
          const directMatch = DIRECT_DEFAULT_PHOTOS.find(d => d.id === item.id);
          const isOldPreset = 
            item.url.includes("1518199266791") || 
            item.url.includes("1544568100") || 
            item.url.includes("1516589178581") ||
            item.url.includes("1621184455862") ||
            item.url.includes("1544005313") ||
            item.url.includes("1596464716127") ||
            item.url.includes("images.unsplash.com");
          if (isOldPreset && directMatch) {
            return directMatch;
          }
          return item;
        });
        setPhotos(migrated);
        localStorage.setItem("birthday_surprises_photos", JSON.stringify(migrated));
      } catch (e) {
        setPhotos(DIRECT_DEFAULT_PHOTOS);
      }
    } else {
      setPhotos(DIRECT_DEFAULT_PHOTOS);
    }
  }, []);

  const savePhotos = (updated: PolaroidPhoto[]) => {
    setPhotos(updated);
    localStorage.setItem("birthday_surprises_photos", JSON.stringify(updated));
  };

  // Convert uploaded file to base64
  const handleUpload = (id: string, file: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        const updated = photos.map((p) => {
          if (p.id === id) {
            return { ...p, url: result, date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) };
          }
          return p;
        });
        savePhotos(updated);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetPhoto = (id: string) => {
    const def = DIRECT_DEFAULT_PHOTOS.find((p) => p.id === id);
    if (def) {
      const updated = photos.map((p) => (p.id === id ? def : p));
      savePhotos(updated);
    }
  };

  const startEditing = (p: PolaroidPhoto) => {
    setEditingId(p.id);
    setEditCaption(p.caption);
  };

  const saveCaption = (id: string) => {
    const updated = photos.map((p) => {
      if (p.id === id) {
        return { ...p, caption: editCaption };
      }
      return p;
    });
    savePhotos(updated);
    setEditingId(null);
  };

  return (
    <div className="relative w-full py-2">
      {/* Visual hanging line */}
      <div className="absolute top-2 inset-x-4 h-0.5 bg-pink-300/40 opacity-70 z-0">
        <div className="absolute inset-x-0 -top-1 flex justify-around text-[10px] text-pink-400 select-none">
          <span>🎀</span>
          <span>🎀</span>
          <span>🎀</span>
        </div>
      </div>

      {/* Grid of polaroids */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 relative z-10">
        {photos.map((photo, index) => {
          // Stagger the rotation swings slightly for realism
          const swingAngles = index % 2 === 0 ? [-2, 2, -2] : [2, -2, 2];
          return (
            <motion.div
              key={photo.id}
              className="flex flex-col items-center"
              animate={{ rotate: swingAngles }}
              transition={{
                duration: 4.5 + index * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ originX: "50%", originY: "-10px" }}
            >
              {/* Golden peg pin */}
              <div className="w-2.5 h-2.5 bg-rose-400 rounded-full shadow -mb-1 z-20" />

              {/* Polaroid card */}
              <div className="relative bg-white p-3 pb-5 rounded shadow-lg border border-pink-100 max-w-[210px] w-full transform hover:scale-105 hover:rotate-0 transition-transform duration-300 group">
                {/* Photo container */}
                <div className="relative aspect-square w-full bg-pink-50 overflow-hidden border border-gray-100 rounded-sm">
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Photo hover triggers */}
                  <div className="absolute inset-0 bg-pink-900/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity duration-300">
                    <button
                      id={`btn_zoom_${photo.id}`}
                      onClick={() => setSelectedPhoto(photo)}
                      className="p-1.5 bg-white/90 text-pink-600 rounded-full hover:bg-white transition-transform scale-90 group-hover:scale-100 cursor-pointer"
                      title="Enlarge Snapshot"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    <label
                      htmlFor={`upload_input_${photo.id}`}
                      className="p-1.5 bg-white/90 text-pink-600 rounded-full hover:bg-white transition-transform scale-90 group-hover:scale-100 cursor-pointer"
                      title="Upload custom photo"
                    >
                      <Camera className="w-4 h-4" />
                      <input
                        id={`upload_input_${photo.id}`}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleUpload(photo.id, file);
                        }}
                      />
                    </label>
                    <button
                      id={`btn_reset_${photo.id}`}
                      onClick={() => handleResetPhoto(photo.id)}
                      className="p-1.5 bg-white/90 text-pink-600 rounded-full hover:bg-white transition-transform scale-90 group-hover:scale-100 cursor-pointer"
                      title="Default Photo"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Hand-edited Caption area */}
                <div className="mt-3 text-center min-h-[44px] flex flex-col justify-center px-1">
                  {editingId === photo.id ? (
                    <div className="flex gap-1 items-center justify-center">
                      <input
                        className="border-b border-pink-400 bg-transparent text-[11px] text-pink-900 italic font-medium w-full text-center focus:outline-none"
                        value={editCaption}
                        onChange={(e) => setEditCaption(e.target.value)}
                        placeholder="Type sweet caption..."
                        maxLength={50}
                        autoFocus
                      />
                      <button
                        onClick={() => saveCaption(photo.id)}
                        className="p-0.5 text-green-600 hover:bg-green-50 rounded"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="relative inline-block max-w-full group/caption">
                      <p className="font-serif text-sm text-pink-800 leading-relaxed truncate px-4">
                        {photo.caption}
                      </p>
                      
                      {/* Edit caption trigger button */}
                      <button
                        onClick={() => startEditing(photo)}
                        className="absolute right-0 top-1/2 -translate-y-1/2 opacity-0 group-hover/caption:opacity-100 p-0.5 text-pink-400 hover:text-pink-600 transition-opacity"
                        title="Edit text"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                  {photo.date && (
                    <span className="text-[9px] font-sans font-medium tracking-wide text-pink-400 block mt-1 uppercase">
                      🕒 {photo.date}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox photo viewer */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-pink-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              className="bg-white p-4 pb-6 rounded-xl max-w-lg w-full shadow-2xl relative border border-pink-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                id="btn_close_lightbox"
                className="absolute -top-3 -right-3 p-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-full shadow-lg transition-transform hover:scale-110 cursor-pointer"
                onClick={() => setSelectedPhoto(null)}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="rounded-lg overflow-hidden border border-pink-50 shadow-inner">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.caption}
                  className="w-full max-h-[70vh] object-contain mx-auto"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="mt-4 text-center">
                <p className="font-serif text-xl md:text-2xl text-pink-900 px-2 leading-relaxed italic">
                  {selectedPhoto.caption}
                </p>
                {selectedPhoto.date && (
                  <span className="text-[11px] font-sans font-semibold tracking-widest text-pink-400 block mt-2 uppercase">
                    📸 Snapshot taken / {selectedPhoto.date}
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
