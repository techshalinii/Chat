import React from "react";
import {
  Image as ImageIcon,
  Play,
  Video,
} from "lucide-react";

interface Media {
  id: string;
  url: string;
  type: "image" | "video";
}

interface UserMediaProps {
  media: Media[];
}

export const UserMedia: React.FC<
  UserMediaProps
> = ({ media }) => {
  if (!media?.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-14 text-center dark:border-white/10 dark:bg-white/[0.02]">
        
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20">
          <ImageIcon size={28} />
        </div>

        <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
          No Media Yet
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          Shared photos and videos will appear
          here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white/70 p-4 shadow-sm backdrop-blur-xl dark:border-white/5 dark:bg-white/[0.03]">
      
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Shared Media
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {media.length}{" "}
            {media.length === 1
              ? "item"
              : "items"}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300">
          
          <ImageIcon size={14} />

          <span>Gallery</span>
        </div>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        
        {media.map((item) => (
          <div
            key={item.id}
            className="group relative aspect-square overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-900"
          >
            
            {/* Media */}
            {item.type === "image" ? (
              <img
                src={item.url}
                alt="Shared media"
                className="h-full w-full object-cover transition-all duration-300 group-hover:scale-110"
              />
            ) : (
              <video
                src={item.url}
                className="h-full w-full object-cover"
              />
            )}

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition-all duration-300 group-hover:opacity-100" />

            {/* Video Icon */}
            {item.type === "video" && (
              <div className="absolute inset-0 flex items-center justify-center">
                
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-black/50 backdrop-blur-xl transition-all duration-300 group-hover:scale-110">
                  <Play
                    size={22}
                    className="ml-1 text-white"
                    fill="white"
                  />
                </div>
              </div>
            )}

            {/* Bottom Badge */}
            <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-xl transition-all duration-300 group-hover:opacity-100">
              
              {item.type === "image" ? (
                <ImageIcon size={12} />
              ) : (
                <Video size={12} />
              )}

              <span>
                {item.type === "image"
                  ? "Image"
                  : "Video"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};